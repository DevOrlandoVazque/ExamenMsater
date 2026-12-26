using System.ComponentModel.DataAnnotations;

namespace ExamenMaster.Bussiness.Auth
{
    public class LoginDto
    {
        [Required]
        [EmailAddress]
        public string CorreoElectronico { get; set; }

        [Required]
        public string Password { get; set; }
    }
}
