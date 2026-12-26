using ExamenMaster.Entitys;
using Microsoft.EntityFrameworkCore;

namespace ExamenMaster.Data
{
    public class ExamenMasterDbContext : DbContext
    {
        public ExamenMasterDbContext(
            DbContextOptions<ExamenMasterDbContext> options)
            : base(options)
        {
        }

        public DbSet<Cliente> Clientes { get; set; }
        public DbSet<Tienda> Tiendas { get; set; }
        public DbSet<Articulo> Articulos { get; set; }
        public DbSet<ArticuloTienda> ArticuloTiendas { get; set; }
        public DbSet<ClienteArticulo> ClienteArticulos { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.Entity<Cliente>(b =>
            {
                b.ToTable("Clientes");

                b.HasKey(x => x.Id);

                b.Property(x => x.Nombre)
                    .IsRequired()
                    .HasMaxLength(100);

                b.Property(x => x.Apellidos)
                    .IsRequired()
                    .HasMaxLength(150);

                b.Property(x => x.Direccion)
                    .IsRequired()
                    .HasMaxLength(300);

                b.Property(x => x.CorreoElectronico)
                    .IsRequired()
                    .HasMaxLength(256);

                b.Property(x => x.PasswordHash)
                    .IsRequired()
                    .HasMaxLength(500);

                b.HasIndex(x => x.CorreoElectronico)
                    .IsUnique();
            });

            builder.Entity<Tienda>(b =>
            {
                b.ToTable("Tiendas");

                b.HasKey(x => x.Id);

                b.Property(x => x.Sucursal)
                    .IsRequired()
                    .HasMaxLength(150);

                b.Property(x => x.Direccion)
                    .IsRequired()
                    .HasMaxLength(300);
            });

            builder.Entity<Articulo>(b =>
            {
                b.ToTable("Articulos");

                b.HasKey(x => x.Id);

                b.Property(x => x.Codigo)
                    .IsRequired()
                    .HasMaxLength(50);

                b.Property(x => x.Descripcion)
                    .IsRequired()
                    .HasMaxLength(300);

                b.Property(x => x.Precio)
                    .HasColumnType("decimal(18,2)");

                b.Property(x => x.Imagen)
                    .HasMaxLength(500);

                b.HasIndex(x => x.Codigo)
                    .IsUnique();
            });

            builder.Entity<ArticuloTienda>(b =>
            {
                b.ToTable("ArticuloTiendas");

                b.HasKey(x => x.Id);

                b.Property(x => x.Fecha)
                    .HasColumnType("datetime2");

                b.HasIndex(x => new
                {
                    x.ArticuloId,
                    x.TiendaId
                }).IsUnique();

                b.Property(x => x.Stock)
    .IsConcurrencyToken();

                b.HasOne(x => x.Articulo)
                    .WithMany(x => x.ArticuloTiendas)
                    .HasForeignKey(x => x.ArticuloId)
                    .OnDelete(DeleteBehavior.Restrict);

                b.HasOne(x => x.Tienda)
                    .WithMany(x => x.ArticuloTiendas)
                    .HasForeignKey(x => x.TiendaId)
                    .OnDelete(DeleteBehavior.Restrict);
            });

            builder.Entity<ClienteArticulo>(b =>
            {
                b.ToTable("ClienteArticulos");

                b.HasKey(x => x.Id);

                b.Property(x => x.Fecha)
                    .HasColumnType("datetime2");

                b.Property(x => x.PrecioUnitario)
                    .HasColumnType("decimal(18,2)");

                b.HasOne(x => x.Cliente)
                    .WithMany(x => x.ClienteArticulos)
                    .HasForeignKey(x => x.ClienteId)
                    .OnDelete(DeleteBehavior.Restrict);

                b.HasOne(x => x.Articulo)
                    .WithMany()
                    .HasForeignKey(x => x.ArticuloId)
                    .OnDelete(DeleteBehavior.Restrict);

                b.HasOne(x => x.Tienda)
                    .WithMany()
                    .HasForeignKey(x => x.TiendaId)
                    .OnDelete(DeleteBehavior.Restrict);
            });
        }
    }
}
