
namespace Ecommerce.Core.Entities
{
    public interface IAuditableEntity
    {
        DateTime CreatedOn { get; set; }
        DateTime? LastUpdatedOn { get; set; }
    }
}
