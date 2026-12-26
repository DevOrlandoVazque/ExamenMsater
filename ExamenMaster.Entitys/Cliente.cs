using System.Collections.Generic;

namespace ExamenMaster.Entitys
{
    public class Cliente
    {
        public int Id { get; set; }

        public string Nombre { get; set; }

        public string Apellidos { get; set; }

        public string Direccion { get; set; }

        public string CorreoElectronico { get; set; }

        public string PasswordHash { get; set; }

        public ICollection<ClienteArticulo> ClienteArticulos { get; set; }
            = new List<ClienteArticulo>();
    }
}
