using System.Threading.Tasks;

namespace ExamenMaster.Bussiness.Carrito
{
    public interface ICarritoService
    {
        Task<decimal?> ComprarAsync(int clienteId, CompraDto input);
    }
}
