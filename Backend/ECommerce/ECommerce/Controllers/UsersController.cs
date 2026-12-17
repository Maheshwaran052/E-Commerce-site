
using Ecommerce.Core.DTOs.Users;
using Ecommerce.Core.Services;
using Microsoft.AspNetCore.Mvc;

namespace ECommerce.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        // GET: api/Users
        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllUsers();

            return Ok(users);
        }

        // GET: api/Users/1
        [HttpGet("{userId}")]
        public async Task<IActionResult> GetUserById(int userId)
        {
            var user = await _userService.GetUserById(userId);

            if (user == null)
                return NotFound("User not found.");

            return Ok(user);
        }

        // POST: api/Users
        [HttpPost]
        public async Task<IActionResult> AddUser(
            [FromBody] CreateUserDto userDto)
        {
            try
            {
                var createdUser = await _userService.AddUser(userDto);

                return CreatedAtAction(
                    nameof(GetUserById),
                    new { userId = createdUser.UserId },
                    createdUser
                );
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(ex.Message);
            }
        }

        // PUT: api/Users/1
        [HttpPut("{userId}")]
        public async Task<IActionResult> UpdateUser(
            int userId,
            [FromBody] UpdateUserDto userDto)
        {
            try
            {
                var updatedUser =
                    await _userService.UpdateUser(userId, userDto);

                if (updatedUser == null)
                    return NotFound("User not found.");

                return Ok(updatedUser);
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(ex.Message);
            }
        }

        // DELETE: api/Users/1
        [HttpDelete("{userId}")]
        public async Task<IActionResult> DeleteUser(int userId)
        {
            try
            {
                var deleted = await _userService.DeleteUser(userId);

                if (!deleted)
                    return NotFound("User not found.");

                return NoContent();
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(ex.Message);
            }
        }
    }
}
