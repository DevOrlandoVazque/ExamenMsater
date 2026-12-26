using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Threading.Tasks;
using ExamenMaster.Bussiness.Auth;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace ExamenMaster.Front.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly IConfiguration _configuration;

        public AuthController(
            IAuthService authService,
            IConfiguration configuration)
        {
            _authService = authService;
            _configuration = configuration;
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> LoginAsync(LoginDto input)
        {
            var cliente = await _authService.LoginAsync(input);

            if (cliente == null)
            {
                return Unauthorized(new
                {
                    message = "Correo electrónico o contraseña incorrectos."
                });
            }

            var adminClientId = _configuration
                .GetValue<int>("Jwt:AdminClientId");

            var rol = cliente.Id == adminClientId
                ? "Admin"
                : "Cliente";

            var claims = new[]
            {
                new Claim(
                    ClaimTypes.NameIdentifier,
                    cliente.Id.ToString()),

                new Claim(
                    ClaimTypes.Name,
                    cliente.Nombre),

                new Claim(
                    ClaimTypes.Email,
                    cliente.CorreoElectronico),

                new Claim(
                    ClaimTypes.Role,
                    rol)
            };

            var key = new SymmetricSecurityKey(
                Convert.FromBase64String(
                    _configuration["Jwt:Key"]));

            var credentials = new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256);

            var expiration = DateTime.UtcNow.AddMinutes(
                _configuration.GetValue<int>("Jwt:ExpirationMinutes"));

            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: expiration,
                signingCredentials: credentials);

            return Ok(new
            {
                token = new JwtSecurityTokenHandler().WriteToken(token),
                expiration,
                rol,
                cliente
            });
        }
    }
}
