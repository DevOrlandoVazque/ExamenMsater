using System;
using System.Threading.Tasks;
using ExamenMaster.Data;
using ExamenMaster.Entitys;
using Microsoft.EntityFrameworkCore;

namespace ExamenMaster.Bussiness.Carrito
{
    public class CarritoService : ICarritoService
    {
        private readonly ExamenMasterDbContext _context;

        public CarritoService(ExamenMasterDbContext context)
        {
            _context = context;
        }

        public async Task<decimal?> ComprarAsync(
            int clienteId,
            CompraDto input)
        {
            var cliente = await _context.Clientes.FindAsync(clienteId);

            if (cliente == null || input.Articulos.Count == 0)
                return null;

            decimal total = 0;
            var fecha = DateTime.UtcNow;

            foreach (var item in input.Articulos)
            {
                var articuloTienda = await _context.ArticuloTiendas
                    .Include(x => x.Articulo)
                    .FirstOrDefaultAsync(x =>
                        x.ArticuloId == item.ArticuloId &&
                        x.TiendaId == item.TiendaId);

                if (articuloTienda == null ||
                    item.Cantidad <= 0 ||
                    articuloTienda.Stock < item.Cantidad)
                {
                    return null;
                }

                var compra = new ClienteArticulo
                {
                    ClienteId = clienteId,
                    ArticuloId = item.ArticuloId,
                    TiendaId = item.TiendaId,
                    Cantidad = item.Cantidad,
                    PrecioUnitario = articuloTienda.Articulo.Precio,
                    Fecha = fecha
                };

                articuloTienda.Stock -= item.Cantidad;

                total += compra.Cantidad * compra.PrecioUnitario;

                _context.ClienteArticulos.Add(compra);
            }

            await _context.SaveChangesAsync();

            return total;
        }
    }
}
