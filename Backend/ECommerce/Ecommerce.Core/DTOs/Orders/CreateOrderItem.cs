
using System.ComponentModel.DataAnnotations;

namespace Ecommerce.Core.DTOs.Orders
{
    public class CreateOrderItemDto
    {
        [Range(1, int.MaxValue)]
        public int ProductId { get; set; }

        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }
    }
}
