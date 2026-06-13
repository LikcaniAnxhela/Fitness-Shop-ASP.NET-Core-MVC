using Microsoft.AspNetCore.Mvc;

namespace FitnessApp.Controllers
{
    public class ShopController : Controller
    {
        public IActionResult Supplements()
        {
            return View();
        }

        public IActionResult Equipment()
        {
            return View();
        }

        public IActionResult Clothes()
        {
            return View();
        }

        public IActionResult Cart()
        {
            return View();
        }
    }
}