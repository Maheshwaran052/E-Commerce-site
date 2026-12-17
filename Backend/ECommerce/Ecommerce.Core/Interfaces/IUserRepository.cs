
using Ecommerce.Core.Entities;

namespace Ecommerce.Core.Interfaces
{
    public interface IUserRepository
    {
        Task<IEnumerable<User>> GetAllUsers();

        Task<User?> GetUserById(int userId);

        Task<User?> GetUserByIdForUpdate(int userId);

        Task<bool> EmailExists(string email, int? excludeUserId = null);

        Task<bool> UserHasOrders(int userId);

        Task<User> AddUser(User user);

        Task<User> UpdateUser(User user);

        Task<User> DeleteUser(User user);
    }
}
