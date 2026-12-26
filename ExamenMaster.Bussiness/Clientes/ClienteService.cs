using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ExamenMaster.Data;
using ExamenMaster.Entitys;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace ExamenMaster.Bussiness.Clientes
{
    public class ClienteService : IClienteService
    {
        private readonly ExamenMasterDbContext _context;
        private readonly IPasswordHasher<Cliente> _passwordHasher;

        public ClienteService(
            ExamenMasterDbContext context,
            IPasswordHasher<Cliente> passwordHasher)
        {
            _context = context;
            _passwordHasher = passwordHasher;
        }

        public async Task<List<ClienteDto>> GetListAsync()
        {
            return await ConsultarClientes()
                .ToListAsync();
        }

        public async Task<ClienteDto> GetAsync(int id)
        {
            return await ConsultarClientes()
                .FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<ClienteDto> CreateAsync(
            CreateClienteDto input)
        {
            var cliente = new Cliente
            {
                Nombre = input.Nombre,
                Apellidos = input.Apellidos,
                Direccion = input.Direccion,
                CorreoElectronico = input.CorreoElectronico
                    .Trim()
                    .ToLowerInvariant()
            };

            cliente.PasswordHash = _passwordHasher.HashPassword(
                cliente, input.Password);

            _context.Clientes.Add(cliente);

            await _context.SaveChangesAsync();

            return await GetAsync(cliente.Id);
        }

        public async Task<ClienteDto> UpdateAsync(
            int id,
            CreateUpdateClienteDto input)
        {
            var cliente = await _context.Clientes.FindAsync(id);

            if (cliente == null)
                return null;

            cliente.Nombre = input.Nombre;
            cliente.Apellidos = input.Apellidos;
            cliente.Direccion = input.Direccion;
            cliente.CorreoElectronico = input.CorreoElectronico
                .Trim()
                .ToLowerInvariant();

            await _context.SaveChangesAsync();

            return await GetAsync(id);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var cliente = await _context.Clientes.FindAsync(id);

            if (cliente == null)
                return false;

            _context.Clientes.Remove(cliente);

            await _context.SaveChangesAsync();

            return true;
        }

        private IQueryable<ClienteDto> ConsultarClientes()
        {
            return _context.Clientes
                .Select(x => new ClienteDto
                {
                    Id = x.Id,
                    Nombre = x.Nombre,
                    Apellidos = x.Apellidos,
                    Direccion = x.Direccion,
                    CorreoElectronico = x.CorreoElectronico,

                    Articulos = x.ClienteArticulos
                        .Select(a => new ClienteArticuloDto
                        {
                            ArticuloId = a.ArticuloId,
                            Codigo = a.Articulo.Codigo,
                            Descripcion = a.Articulo.Descripcion,
                            TiendaId = a.TiendaId,
                            Sucursal = a.Tienda.Sucursal,
                            Fecha = a.Fecha,
                            Cantidad = a.Cantidad,
                            PrecioUnitario = a.PrecioUnitario
                        })
                        .ToList()
                });
        }
    }
}
