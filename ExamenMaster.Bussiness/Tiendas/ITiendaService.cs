using System.Collections.Generic;
using System.Threading.Tasks;

namespace ExamenMaster.Bussiness.Tiendas
{
    public interface ITiendaService
    {
        Task<List<TiendaDto>> GetListAsync();

        Task<TiendaDto> GetAsync(int id);

        Task<TiendaDto> CreateAsync(CreateUpdateTiendaDto input);

        Task<TiendaDto> UpdateAsync(int id, CreateUpdateTiendaDto input);

        Task<bool> DeleteAsync(int id);
    }
}
