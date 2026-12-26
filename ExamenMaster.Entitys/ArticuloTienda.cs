using System;

namespace ExamenMaster.Entitys
{
    public class ArticuloTienda
    {
        public int Id { get; set; }

        public int ArticuloId { get; set; }

        public int TiendaId { get; set; }

        public DateTime Fecha { get; set; }

        public int Stock { get; set; }

        public Articulo Articulo { get; set; }

        public Tienda Tienda { get; set; }
    }
}
