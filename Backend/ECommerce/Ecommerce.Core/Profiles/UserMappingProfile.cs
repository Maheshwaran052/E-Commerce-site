
using AutoMapper;
using Ecommerce.Core.DTOs.Users;
using Ecommerce.Core.Entities;

namespace Ecommerce.Core.Profiles
{
    public class UserMappingProfile : Profile
    {
        public UserMappingProfile()
        {
            CreateMap<CreateUserDto, User>();

            CreateMap<UpdateUserDto, User>()
                .ForMember(
                    dest => dest.UserId,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.CreatedOn,
                    opt => opt.Ignore())
                .ForMember(
                    dest => dest.LastUpdatedOn,
                    opt => opt.Ignore());

            CreateMap<User, UserResponseDto>();
        }
    }
}
