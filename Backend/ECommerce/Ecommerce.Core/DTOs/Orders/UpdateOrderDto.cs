
using System.ComponentModel.DataAnnotations;

namespace Ecommerce.Core.DTOs.Orders
{
    public class UpdateOrderDto
    {
        [Required]
        [StringLength(50)]
        public string Status { get; set; } = string.Empty;
    }
}
