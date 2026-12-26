using System.Collections.Generic;
using System.Threading.Tasks;

namespace ExamenMaster.Bussiness.Articulos
{
    public interface IArticuloService
    {
        Task<List<ArticuloDto>> GetListAsync();

        Task<ArticuloDto> GetAsync(int id);

        Task<ArticuloDto> CreateAsync(CreateUpdateArticuloDto input);

        Task<ArticuloDto> UpdateAsync(int id, CreateUpdateArticuloDto input);

        Task<bool> DeleteAsync(int id);
    }
}
