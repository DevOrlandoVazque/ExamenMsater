using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ExamenMaster.Bussiness.Carrito
{
    public class CompraDto
    {
        [Required]
        public List<CompraArticuloDto> Articulos { get; set; }
            = new List<CompraArticuloDto>();
    }

    public class CompraArticuloDto
    {
        [Range(1, int.MaxValue)]
        public int ArticuloId { get; set; }

        [Range(1, int.MaxValue)]
        public int TiendaId { get; set; }

        [Range(1, int.MaxValue)]
        public int Cantidad { get; set; }
    }
}
