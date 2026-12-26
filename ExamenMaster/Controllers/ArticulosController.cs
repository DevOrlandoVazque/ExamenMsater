using System.Collections.Generic;
using System.Threading.Tasks;
using ExamenMaster.Bussiness.Articulos;
using Microsoft.AspNetCore.Mvc;

namespace ExamenMaster.Front.Controllers
{
    [ApiController]
    [Route("api/articulos")]
    public class ArticulosController : ControllerBase
    {
        private readonly IArticuloService _articuloService;

        public ArticulosController(IArticuloService articuloService)
        {
            _articuloService = articuloService;
        }

        [HttpGet]
        public async Task<List<ArticuloDto>> GetListAsync()
        {
            return await _articuloService.GetListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ArticuloDto> GetAsync(int id)
        {
            return await _articuloService.GetAsync(id);
        }

        [HttpPost]
        public async Task<ArticuloDto> CreateAsync(
            CreateUpdateArticuloDto input)
        {
            return await _articuloService.CreateAsync(input);
        }

        [HttpPut("{id}")]
        public async Task<ArticuloDto> UpdateAsync(
            int id,
            CreateUpdateArticuloDto input)
        {
            return await _articuloService.UpdateAsync(id, input);
        }

        [HttpDelete("{id}")]
        public async Task<bool> DeleteAsync(int id)
        {
            return await _articuloService.DeleteAsync(id);
        }
    }
}
