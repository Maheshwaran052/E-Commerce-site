
using AutoMapper;
using Ecommerce.Core.DTOs.Users;
using Ecommerce.Core.Entities;
using Ecommerce.Core.Interfaces;
using Ecommerce.Core.Services;

namespace ECommerce.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IMapper _mapper;

        public UserService(
            IUserRepository userRepository,
            IMapper mapper)
        {
            _userRepository = userRepository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<UserResponseDto>> GetAllUsers()
        {
            var users = await _userRepository.GetAllUsers();

            return _mapper.Map<IEnumerable<UserResponseDto>>(users);
        }

        public async Task<UserResponseDto?> GetUserById(int userId)
        {
            var user = await _userRepository.GetUserById(userId);

            if (user == null)
                return null;

            return _mapper.Map<UserResponseDto>(user);
        }

        public async Task<UserResponseDto> AddUser(CreateUserDto userDto)
        {
            var emailExists = await _userRepository.EmailExists(
                userDto.Email);

            if (emailExists)
                throw new InvalidOperationException(
                    "A user with this email already exists.");

            var user = _mapper.Map<User>(userDto);

            var createdUser = await _userRepository.AddUser(user);

            return _mapper.Map<UserResponseDto>(createdUser);
        }

        public async Task<UserResponseDto?> UpdateUser(
            int userId,
            UpdateUserDto userDto)
        {
            var existingUser =
                await _userRepository.GetUserByIdForUpdate(userId);

            if (existingUser == null)
                return null;

            var emailExists = await _userRepository.EmailExists(
                userDto.Email,
                userId);

            if (emailExists)
                throw new InvalidOperationException(
                    "Another user is already registered with this email.");

            _mapper.Map(userDto, existingUser);

            var updatedUser =
                await _userRepository.UpdateUser(existingUser);

            return _mapper.Map<UserResponseDto>(updatedUser);
        }

        public async Task<bool> DeleteUser(int userId)
        {
            var existingUser =
                await _userRepository.GetUserByIdForUpdate(userId);

            if (existingUser == null)
                return false;

            var hasOrders =
                await _userRepository.UserHasOrders(userId);

            if (hasOrders)
                throw new InvalidOperationException(
                    "This user cannot be deleted because they have existing orders.");

            await _userRepository.DeleteUser(existingUser);

            return true;
        }
    }
}
