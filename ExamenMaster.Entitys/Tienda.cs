using System.Collections.Generic;

namespace ExamenMaster.Entitys
{
    public class Tienda
    {
        public int Id { get; set; }

        public string Sucursal { get; set; }

        public string Direccion { get; set; }

        public ICollection<ArticuloTienda> ArticuloTiendas { get; set; }
            = new List<ArticuloTienda>();
    }
}
