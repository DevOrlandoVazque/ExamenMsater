using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ExamenMaster.Bussiness.Articulos
{
    public class CreateUpdateArticuloDto
    {
        [Required]
        [StringLength(50)]
        public string Codigo { get; set; }

        [Required]
        [StringLength(300)]
        public string Descripcion { get; set; }

        [Range(typeof(decimal), "0.01", "999999999999.99")]
        public decimal Precio { get; set; }

        [StringLength(500)]
        public string Imagen { get; set; }

        [Required]
        public List<CreateUpdateArticuloTiendaDto> Tiendas { get; set; }
            = new List<CreateUpdateArticuloTiendaDto>();
    }

    public class CreateUpdateArticuloTiendaDto
    {
        [Range(1, int.MaxValue)]
        public int TiendaId { get; set; }

        [Range(0, int.MaxValue)]
        public int Stock { get; set; }
    }
}
