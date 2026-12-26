using System.ComponentModel.DataAnnotations;

namespace ExamenMaster.Bussiness.Tiendas
{
    public class CreateUpdateTiendaDto
    {
        [Required(ErrorMessage = "La sucursal es obligatoria.")]
        [StringLength(150)]
        public string Sucursal { get; set; }

        [Required(ErrorMessage = "La dirección es obligatoria.")]
        [StringLength(300)]
        public string Direccion { get; set; }
    }
}
