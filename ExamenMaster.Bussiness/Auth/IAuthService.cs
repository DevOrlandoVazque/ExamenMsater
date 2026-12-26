using System.Threading.Tasks;
using ExamenMaster.Bussiness.Clientes;

namespace ExamenMaster.Bussiness.Auth
{
    public interface IAuthService
    {
        Task<ClienteDto> LoginAsync(LoginDto input);
    }
}
