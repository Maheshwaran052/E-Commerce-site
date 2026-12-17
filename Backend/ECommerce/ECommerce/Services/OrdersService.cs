
using AutoMapper;
using Ecommerce.Core.DTOs.Orders;
using Ecommerce.Core.Entities;
using Ecommerce.Core.Interfaces;
using Ecommerce.Core.Services;

namespace ECommerce.Services
{
    public class OrdersService : IOrdersService
    {
        private readonly IOrdersRepository _ordersRepository;
        private readonly IProductRepository _productRepository;
        private readonly IMapper _mapper;

        public OrdersService(
            IOrdersRepository ordersRepository,
            IProductRepository productRepository,
            IMapper mapper)
        {
            _ordersRepository = ordersRepository;
            _productRepository = productRepository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<OrderResponseDto>> GetAllOrders()
        {
            var orders = await _ordersRepository.GetAllOrders();

            return _mapper.Map<IEnumerable<OrderResponseDto>>(orders);
        }

        public async Task<OrderResponseDto?> GetOrderById(int orderId)
        {
            var order = await _ordersRepository.GetOrderById(orderId);

            if (order == null)
                return null;

            return _mapper.Map<OrderResponseDto>(order);
        }

        public async Task<IEnumerable<OrderItemResponseDto>> GetOrderItems(
            int orderId)
        {
            var order = await _ordersRepository.GetOrderById(orderId);

            if (order == null)
                return Enumerable.Empty<OrderItemResponseDto>();

            var orderItems = await _ordersRepository.GetOrderItems(orderId);

            return _mapper.Map<IEnumerable<OrderItemResponseDto>>(orderItems);
        }

        public async Task<OrderResponseDto> AddOrder(CreateOrderDto orderDto)
        {
            // Check whether the user exists.
            var userExists =
                await _ordersRepository.UserExists(orderDto.UserId);

            if (!userExists)
                throw new InvalidOperationException("User not found.");

            // Prevent duplicate products in the same order.
            var duplicateProduct = orderDto.OrderItems
                .GroupBy(item => item.ProductId)
                .Any(group => group.Count() > 1);

            if (duplicateProduct)
                throw new InvalidOperationException(
                    "An order cannot contain duplicate product entries.");

            var order = new Order
            {
                UserId = orderDto.UserId,
                OrderDate = DateTime.UtcNow,
                Status = orderDto.Status,
                OrderItems = new List<OrderItem>()
            };

            decimal totalAmount = 0;

            foreach (var itemDto in orderDto.OrderItems)
            {
                var product = await _productRepository
                    .GetProductById(itemDto.ProductId);

                if (product == null)
                    throw new InvalidOperationException(
                        $"Product {itemDto.ProductId} not found.");

                if (!product.IsActive)
                    throw new InvalidOperationException(
                        $"Product {product.Name} is not available.");

                var orderItem = new OrderItem
                {
                    ProductId = product.ProductId,
                    Quantity = itemDto.Quantity,
                    UnitPrice = product.Price
                };

                order.OrderItems.Add(orderItem);

                totalAmount += orderItem.Quantity * orderItem.UnitPrice;
            }

            order.TotalAmount = totalAmount;

            var createdOrder =
                await _ordersRepository.AddOrder(order);

            return _mapper.Map<OrderResponseDto>(createdOrder);
        }

        public async Task<OrderResponseDto?> UpdateOrder(
            int orderId,
            UpdateOrderDto orderDto)
        {
            var existingOrder =
                await _ordersRepository.GetOrderByIdForUpdate(orderId);

            if (existingOrder == null)
                return null;

            _mapper.Map(orderDto, existingOrder);

            var updatedOrder =
                await _ordersRepository.UpdateOrder(existingOrder);

            // Fetch the updated order with its products for the response.
            var result = await _ordersRepository.GetOrderById(orderId);

            return _mapper.Map<OrderResponseDto>(result);
        }

        public async Task<bool> DeleteOrder(int orderId)
        {
            var existingOrder =
                await _ordersRepository.GetOrderByIdForUpdate(orderId);

            if (existingOrder == null)
                return false;

            await _ordersRepository.DeleteOrder(existingOrder);

            return true;
        }
    }
}
