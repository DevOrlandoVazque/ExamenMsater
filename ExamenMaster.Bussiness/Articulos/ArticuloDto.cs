using System;
using System.Collections.Generic;
using System.Linq;

namespace ExamenMaster.Bussiness.Articulos
{
    public class ArticuloDto
    {
        public int Id { get; set; }

        public string Codigo { get; set; }

        public string Descripcion { get; set; }

        public decimal Precio { get; set; }

        public string Imagen { get; set; }

        public int Stock => Tiendas.Sum(x => x.Stock);

        public List<ArticuloTiendaDto> Tiendas { get; set; }
            = new List<ArticuloTiendaDto>();
    }

    public class ArticuloTiendaDto
    {
        public int TiendaId { get; set; }

        public string Sucursal { get; set; }

        public int Stock { get; set; }

        public DateTime Fecha { get; set; }
    }
}
