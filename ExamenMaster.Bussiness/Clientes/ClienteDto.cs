using System;
using System.Collections.Generic;

namespace ExamenMaster.Bussiness.Clientes
{
    public class ClienteDto
    {
        public int Id { get; set; }

        public string Nombre { get; set; }

        public string Apellidos { get; set; }

        public string Direccion { get; set; }

        public string CorreoElectronico { get; set; }

        public List<ClienteArticuloDto> Articulos { get; set; }
            = new List<ClienteArticuloDto>();
    }

    public class ClienteArticuloDto
    {
        public int ArticuloId { get; set; }

        public string Codigo { get; set; }

        public string Descripcion { get; set; }

        public int TiendaId { get; set; }

        public string Sucursal { get; set; }

        public DateTime Fecha { get; set; }

        public int Cantidad { get; set; }

        public decimal PrecioUnitario { get; set; }

        public decimal Total => Cantidad * PrecioUnitario;
    }
}
