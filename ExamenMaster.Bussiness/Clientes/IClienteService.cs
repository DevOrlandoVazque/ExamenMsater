using System.Collections.Generic;
using System.Threading.Tasks;

namespace ExamenMaster.Bussiness.Clientes
{
    public interface IClienteService
    {
        Task<List<ClienteDto>> GetListAsync();

        Task<ClienteDto> GetAsync(int id);

        Task<ClienteDto> CreateAsync(CreateClienteDto input);

        Task<ClienteDto> UpdateAsync(
            int id, CreateUpdateClienteDto input);

        Task<bool> DeleteAsync(int id);
    }
}
