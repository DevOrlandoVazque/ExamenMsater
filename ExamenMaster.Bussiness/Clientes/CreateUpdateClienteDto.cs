using System.ComponentModel.DataAnnotations;

namespace ExamenMaster.Bussiness.Clientes
{
    public class CreateUpdateClienteDto
    {
        [Required]
        [StringLength(100)]
        public string Nombre { get; set; }

        [Required]
        [StringLength(150)]
        public string Apellidos { get; set; }

        [Required]
        [StringLength(300)]
        public string Direccion { get; set; }

        [Required]
        [EmailAddress]
        [StringLength(256)]
        public string CorreoElectronico { get; set; }
    }

    public class CreateClienteDto : CreateUpdateClienteDto
    {
        [Required]
        [StringLength(128, MinimumLength = 8)]
        public string Password { get; set; }
    }
}
