using Microsoft.AspNetCore.Mvc;

namespace FitnessShop.Controllers
{
    public class AccountController : Controller
    {
        public IActionResult Login()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Login(string email, string password)
        {
            TempData["Message"] = "Login successful!";
            return RedirectToAction("Index", "Home");
        }

        public IActionResult Register()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Register(string name, string email, string password, string confirm)
        {
            TempData["Message"] = "Registration successful!";
            return RedirectToAction("Login", "Account");
        }
    }
}