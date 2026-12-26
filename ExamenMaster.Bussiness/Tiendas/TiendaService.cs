using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ExamenMaster.Data;
using ExamenMaster.Entitys;
using Microsoft.EntityFrameworkCore;

namespace ExamenMaster.Bussiness.Tiendas
{
    public class TiendaService : ITiendaService
    {
        private readonly ExamenMasterDbContext _context;

        public TiendaService(ExamenMasterDbContext context)
        {
            _context = context;
        }

        public async Task<List<TiendaDto>> GetListAsync()
        {
            return await _context.Tiendas
                .Select(x => new TiendaDto
                {
                    Id = x.Id,
                    Sucursal = x.Sucursal,
                    Direccion = x.Direccion
                })
                .ToListAsync();
        }

        public async Task<TiendaDto> GetAsync(int id)
        {
            return await _context.Tiendas
                .Where(x => x.Id == id)
                .Select(x => new TiendaDto
                {
                    Id = x.Id,
                    Sucursal = x.Sucursal,
                    Direccion = x.Direccion
                })
                .FirstOrDefaultAsync();
        }

        public async Task<TiendaDto> CreateAsync(CreateUpdateTiendaDto input)
        {
            var tienda = new Tienda
            {
                Sucursal = input.Sucursal,
                Direccion = input.Direccion
            };

            _context.Tiendas.Add(tienda);
            await _context.SaveChangesAsync();

            return new TiendaDto
            {
                Id = tienda.Id,
                Sucursal = tienda.Sucursal,
                Direccion = tienda.Direccion
            };
        }

        public async Task<TiendaDto> UpdateAsync(int id, CreateUpdateTiendaDto input)
        {
            var tienda = await _context.Tiendas.FindAsync(id);

            if (tienda == null)
                return null;

            tienda.Sucursal = input.Sucursal;
            tienda.Direccion = input.Direccion;

            await _context.SaveChangesAsync();

            return new TiendaDto
            {
                Id = tienda.Id,
                Sucursal = tienda.Sucursal,
                Direccion = tienda.Direccion
            };
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var tienda = await _context.Tiendas.FindAsync(id);

            if (tienda == null)
                return false;

            _context.Tiendas.Remove(tienda);
            await _context.SaveChangesAsync();

            return true;
        }
    }
}
