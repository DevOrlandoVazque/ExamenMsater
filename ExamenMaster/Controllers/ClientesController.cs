using System.Collections.Generic;
using System.Threading.Tasks;
using ExamenMaster.Bussiness.Clientes;
using Microsoft.AspNetCore.Mvc;

namespace ExamenMaster.Front.Controllers
{
    [ApiController]
    [Route("api/clientes")]
    public class ClientesController : ControllerBase
    {
        private readonly IClienteService _clienteService;

        public ClientesController(IClienteService clienteService)
        {
            _clienteService = clienteService;
        }

        [HttpGet]
        public async Task<List<ClienteDto>> GetListAsync()
        {
            return await _clienteService.GetListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ClienteDto> GetAsync(int id)
        {
            return await _clienteService.GetAsync(id);
        }

        [HttpPost]
        public async Task<ClienteDto> CreateAsync(
            CreateClienteDto input)
        {
            return await _clienteService.CreateAsync(input);
        }

        [HttpPut("{id}")]
        public async Task<ClienteDto> UpdateAsync(
            int id,
            CreateUpdateClienteDto input)
        {
            return await _clienteService.UpdateAsync(id, input);
        }

        [HttpDelete("{id}")]
        public async Task<bool> DeleteAsync(int id)
        {
            return await _clienteService.DeleteAsync(id);
        }
    }
}
