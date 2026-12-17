
using AutoMapper;
using Ecommerce.Core.DTOs.Orders;
using Ecommerce.Core.Entities;

namespace Ecommerce.Core.Profiles
{
    public class OrdersMappingProfile : Profile
    {
        public OrdersMappingProfile()
        {
            CreateMap<Order, OrderResponseDto>();

            CreateMap<OrderItem, OrderItemResponseDto>()
                .ForMember(
                    dest => dest.ProductName,
                    opt => opt.MapFrom(src => src.Product != null
                        ? src.Product.Name
                        : string.Empty))
                .ForMember(
                    dest => dest.SubTotal,
                    opt => opt.MapFrom(src =>
                        src.Quantity * src.UnitPrice));

            CreateMap<UpdateOrderDto, Order>()
                .ForMember(
                    dest => dest.OrderId,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.UserId,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.OrderDate,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.TotalAmount,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.OrderItems,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.CreatedOn,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.LastUpdatedOn,
                    opt => opt.Ignore());
        }
    }
}
