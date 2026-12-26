using System;

namespace ExamenMaster.Entitys
{
    public class ClienteArticulo
    {
        public int Id { get; set; }

        public int ClienteId { get; set; }

        public int ArticuloId { get; set; }

        public int TiendaId { get; set; }

        public DateTime Fecha { get; set; }

        public int Cantidad { get; set; }

        public decimal PrecioUnitario { get; set; }

        public Cliente Cliente { get; set; }

        public Articulo Articulo { get; set; }

        public Tienda Tienda { get; set; }
    }
}
