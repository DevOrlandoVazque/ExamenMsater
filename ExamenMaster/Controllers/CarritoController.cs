using System.Security.Claims;
using System.Threading.Tasks;
using ExamenMaster.Bussiness.Carrito;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ExamenMaster.Front.Controllers
{
    [ApiController]
    [Route("api/carrito")]
    public class CarritoController : ControllerBase
    {
        private readonly ICarritoService _carritoService;

        public CarritoController(ICarritoService carritoService)
        {
            _carritoService = carritoService;
        }

        [HttpPost("comprar")]
        public async Task<IActionResult> ComprarAsync(CompraDto input)
        {
            var clienteId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier));

            try
            {
                var total = await _carritoService.ComprarAsync(
                    clienteId, input);

                if (total == null)
                {
                    return BadRequest(new
                    {
                        message = "No fue posible realizar la compra. Verifica los artículos y sus existencias."
                    });
                }

                return Ok(new
                {
                    message = "Compra realizada correctamente.",
                    total
                });
            }
            catch (DbUpdateConcurrencyException)
            {
                return Conflict(new
                {
                    message = "Las existencias cambiaron. Actualiza el carrito e intenta nuevamente."
                });
            }
        }
    }
}
