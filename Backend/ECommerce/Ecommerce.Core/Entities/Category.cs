using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace Ecommerce.Core.Entities
{
    public class Category : IAuditableEntity
    {
        public int CategoryId { get; set; }

        [Required]
        [StringLength(100, MinimumLength = 3)]
        
        public string Name { get; set; } = string.Empty;

        public DateTime CreatedOn { get; set; }
        public DateTime? LastUpdatedOn { get; set; }
        public ICollection<Product> Products { get; set; } = new List<Product>();
    }
}
