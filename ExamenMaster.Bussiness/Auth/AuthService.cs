using System.Threading.Tasks;
using ExamenMaster.Bussiness.Clientes;
using ExamenMaster.Data;
using ExamenMaster.Entitys;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace ExamenMaster.Bussiness.Auth
{
    public class AuthService : IAuthService
    {
        private readonly ExamenMasterDbContext _context;
        private readonly IPasswordHasher<Cliente> _passwordHasher;

        public AuthService(
            ExamenMasterDbContext context,
            IPasswordHasher<Cliente> passwordHasher)
        {
            _context = context;
            _passwordHasher = passwordHasher;
        }

        public async Task<ClienteDto> LoginAsync(LoginDto input)
        {
            var correo = input.CorreoElectronico
                .Trim()
                .ToLowerInvariant();

            var cliente = await _context.Clientes
                .FirstOrDefaultAsync(x => x.CorreoElectronico == correo);

            if (cliente == null)
                return null;

            var resultado = _passwordHasher.VerifyHashedPassword(
                cliente,
                cliente.PasswordHash,
                input.Password);

            if (resultado == PasswordVerificationResult.Failed)
                return null;

            return new ClienteDto
            {
                Id = cliente.Id,
                Nombre = cliente.Nombre,
                Apellidos = cliente.Apellidos,
                Direccion = cliente.Direccion,
                CorreoElectronico = cliente.CorreoElectronico
            };
        }
    }
}
