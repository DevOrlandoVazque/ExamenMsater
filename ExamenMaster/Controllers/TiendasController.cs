using System.Collections.Generic;
using System.Threading.Tasks;
using ExamenMaster.Bussiness.Tiendas;
using Microsoft.AspNetCore.Mvc;

namespace ExamenMaster.Front.Controllers
{
    [ApiController]
    [Route("api/tiendas")]
    public class TiendasController : ControllerBase
    {
        private readonly ITiendaService _tiendaService;

        public TiendasController(ITiendaService tiendaService)
        {
            _tiendaService = tiendaService;
        }

        [HttpGet]
        public async Task<List<TiendaDto>> GetListAsync()
        {
            return await _tiendaService.GetListAsync();
        }

        [HttpGet("{id}")]
        public async Task<TiendaDto> GetAsync(int id)
        {
            return await _tiendaService.GetAsync(id);
        }

        [HttpPost]
        public async Task<TiendaDto> CreateAsync(
            CreateUpdateTiendaDto input)
        {
            return await _tiendaService.CreateAsync(input);
        }

        [HttpPut("{id}")]
        public async Task<TiendaDto> UpdateAsync(
            int id,
            CreateUpdateTiendaDto input)
        {
            return await _tiendaService.UpdateAsync(id, input);
        }

        [HttpDelete("{id}")]
        public async Task<bool> DeleteAsync(int id)
        {
            return await _tiendaService.DeleteAsync(id);
        }
    }
}
