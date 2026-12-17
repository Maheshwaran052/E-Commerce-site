
using Ecommerce.Core.DTOs.Users;

namespace Ecommerce.Core.Services
{
    public interface IUserService
    {
        Task<IEnumerable<UserResponseDto>> GetAllUsers();

        Task<UserResponseDto?> GetUserById(int userId);

        Task<UserResponseDto> AddUser(CreateUserDto userDto);

        Task<UserResponseDto?> UpdateUser(
            int userId,
            UpdateUserDto userDto);

        Task<bool> DeleteUser(int userId);
    }
}
