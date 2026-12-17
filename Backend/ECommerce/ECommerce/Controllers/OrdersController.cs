
using Ecommerce.Core.DTOs.Orders;
using Ecommerce.Core.Services;
using Microsoft.AspNetCore.Mvc;

namespace ECommerce.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly IOrdersService _ordersService;

        public OrdersController(IOrdersService ordersService)
        {
            _ordersService = ordersService;
        }

        // GET: api/Orders
        [HttpGet]
        public async Task<IActionResult> GetAllOrders()
        {
            var orders = await _ordersService.GetAllOrders();

            return Ok(orders);
        }

        // GET: api/Orders/1
        [HttpGet("{orderId}")]
        public async Task<IActionResult> GetOrderById(int orderId)
        {
            var order = await _ordersService.GetOrderById(orderId);

            if (order == null)
                return NotFound("Order not found.");

            return Ok(order);
        }

        // GET: api/Orders/1/items
        [HttpGet("{orderId}/items")]
        public async Task<IActionResult> GetOrderItems(int orderId)
        {
            var orderItems =
                await _ordersService.GetOrderItems(orderId);

            if (!orderItems.Any())
            {
                var order = await _ordersService.GetOrderById(orderId);

                if (order == null)
                    return NotFound("Order not found.");
            }

            return Ok(orderItems);
        }

        // POST: api/Orders
        [HttpPost]
        public async Task<IActionResult> AddOrder(
            [FromBody] CreateOrderDto orderDto)
        {
            try
            {
                var createdOrder =
                    await _ordersService.AddOrder(orderDto);

                return CreatedAtAction(
                    nameof(GetOrderById),
                    new { orderId = createdOrder.OrderId },
                    createdOrder
                );
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // PUT: api/Orders/1
        [HttpPut("{orderId}")]
        public async Task<IActionResult> UpdateOrder(
            int orderId,
            [FromBody] UpdateOrderDto orderDto)
        {
            var updatedOrder =
                await _ordersService.UpdateOrder(orderId, orderDto);

            if (updatedOrder == null)
                return NotFound("Order not found.");

            return Ok(updatedOrder);
        }

        // DELETE: api/Orders/1
        [HttpDelete("{orderId}")]
        public async Task<IActionResult> DeleteOrder(int orderId)
        {
            var deleted = await _ordersService.DeleteOrder(orderId);

            if (!deleted)
                return NotFound("Order not found.");

            return NoContent();
        }
    }
}
