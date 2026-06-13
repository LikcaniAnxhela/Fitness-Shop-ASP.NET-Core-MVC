using System.Collections.Generic;

namespace FitnessShop.Models
{
    public class Order
    {
        public int OrderId { get; set; }
        public User Customer { get; set; }
        public List<CartItem> Items { get; set; }
        public decimal TotalAmount { get; set; }

        public decimal CalculateTotal()
        {
            decimal total = 0;

            foreach (CartItem item in Items)
            {
                total += item.GetSubtotal();
            }

            return total;
        }
    }
}