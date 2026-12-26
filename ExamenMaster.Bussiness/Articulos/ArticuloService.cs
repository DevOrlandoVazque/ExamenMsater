using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ExamenMaster.Data;
using ExamenMaster.Entitys;
using Microsoft.EntityFrameworkCore;

namespace ExamenMaster.Bussiness.Articulos
{
    public class ArticuloService : IArticuloService
    {
        private readonly ExamenMasterDbContext _context;

        public ArticuloService(ExamenMasterDbContext context)
        {
            _context = context;
        }

        public async Task<List<ArticuloDto>> GetListAsync()
        {
            return await ConsultarArticulos()
                .ToListAsync();
        }

        public async Task<ArticuloDto> GetAsync(int id)
        {
            return await ConsultarArticulos()
                .FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<ArticuloDto> CreateAsync(
            CreateUpdateArticuloDto input)
        {
            var articulo = new Articulo
            {
                Codigo = input.Codigo,
                Descripcion = input.Descripcion,
                Precio = input.Precio,
                Imagen = input.Imagen,

                ArticuloTiendas = input.Tiendas
                    .Select(x => new ArticuloTienda
                    {
                        TiendaId = x.TiendaId,
                        Stock = x.Stock,
                        Fecha = DateTime.UtcNow
                    })
                    .ToList()
            };

            _context.Articulos.Add(articulo);

            await _context.SaveChangesAsync();

            return await GetAsync(articulo.Id);
        }

        public async Task<ArticuloDto> UpdateAsync(
            int id,
            CreateUpdateArticuloDto input)
        {
            var articulo = await _context.Articulos
                .Include(x => x.ArticuloTiendas)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (articulo == null)
                return null;

            articulo.Codigo = input.Codigo;
            articulo.Descripcion = input.Descripcion;
            articulo.Precio = input.Precio;
            articulo.Imagen = input.Imagen;

            var tiendasEliminar = articulo.ArticuloTiendas
                .Where(x => !input.Tiendas.Any(
                    t => t.TiendaId == x.TiendaId))
                .ToList();

            _context.ArticuloTiendas.RemoveRange(tiendasEliminar);

            foreach (var tienda in input.Tiendas)
            {
                var articuloTienda = articulo.ArticuloTiendas
                    .FirstOrDefault(x => x.TiendaId == tienda.TiendaId);

                if (articuloTienda == null)
                {
                    articulo.ArticuloTiendas.Add(new ArticuloTienda
                    {
                        TiendaId = tienda.TiendaId,
                        Stock = tienda.Stock,
                        Fecha = DateTime.UtcNow
                    });
                }
                else
                {
                    articuloTienda.Stock = tienda.Stock;
                }
            }

            await _context.SaveChangesAsync();

            return await GetAsync(id);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var articulo = await _context.Articulos
                .Include(x => x.ArticuloTiendas)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (articulo == null)
                return false;

            _context.ArticuloTiendas.RemoveRange(
                articulo.ArticuloTiendas);

            _context.Articulos.Remove(articulo);

            await _context.SaveChangesAsync();

            return true;
        }

        private IQueryable<ArticuloDto> ConsultarArticulos()
        {
            return _context.Articulos
                .Select(x => new ArticuloDto
                {
                    Id = x.Id,
                    Codigo = x.Codigo,
                    Descripcion = x.Descripcion,
                    Precio = x.Precio,
                    Imagen = x.Imagen,

                    Tiendas = x.ArticuloTiendas
                        .Select(t => new ArticuloTiendaDto
                        {
                            TiendaId = t.TiendaId,
                            Sucursal = t.Tienda.Sucursal,
                            Stock = t.Stock,
                            Fecha = t.Fecha
                        })
                        .ToList()
                });
        }
    }
}
