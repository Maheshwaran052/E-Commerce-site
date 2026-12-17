
using Ecommerce.Core.DTOs.Orders;

namespace Ecommerce.Core.Services
{
    public interface IOrdersService
    {
        Task<IEnumerable<OrderResponseDto>> GetAllOrders();

        Task<OrderResponseDto?> GetOrderById(int orderId);

        Task<IEnumerable<OrderItemResponseDto>> GetOrderItems(int orderId);

        Task<OrderResponseDto> AddOrder(CreateOrderDto orderDto);

        Task<OrderResponseDto?> UpdateOrder(
            int orderId,
            UpdateOrderDto orderDto);

        Task<bool> DeleteOrder(int orderId);
    }
}
