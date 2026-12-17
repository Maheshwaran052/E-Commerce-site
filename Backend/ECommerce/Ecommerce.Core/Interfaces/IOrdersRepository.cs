
using Ecommerce.Core.Entities;

namespace Ecommerce.Core.Interfaces
{
    public interface IOrdersRepository
    {
        Task<IEnumerable<Order>> GetAllOrders();

        Task<Order?> GetOrderById(int orderId);

        Task<Order?> GetOrderByIdForUpdate(int orderId);

        Task<IEnumerable<OrderItem>> GetOrderItems(int orderId);

        Task<bool> UserExists(int userId);

        Task<Order> AddOrder(Order order);

        Task<Order> UpdateOrder(Order order);

        Task<Order> DeleteOrder(Order order);
    }
}
