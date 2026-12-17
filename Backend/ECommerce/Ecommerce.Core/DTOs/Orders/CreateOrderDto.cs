
using System.ComponentModel.DataAnnotations;

namespace Ecommerce.Core.DTOs.Orders
{
    public class CreateOrderDto
    {
        [Required]
        [Range(1, int.MaxValue)]
        public int UserId { get; set; }

        [Required]
        [StringLength(50)]
        public string Status { get; set; } = "Pending";

        [Required]
        [MinLength(1, ErrorMessage = "An order must contain at least one item.")]
        public List<CreateOrderItemDto> OrderItems { get; set; } = new();
    }
}
