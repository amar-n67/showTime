using showTime.Models.ViewModels;

namespace showTime.Helpers;

public sealed record SupportContactLinks(string CallUrl, string WhatsAppUrl, string EmailUrl)
{
    public static SupportContactLinks Create(DeveloperVM? profile, string? userName)
    {
        static string OrDefault(string? value, string fallback) =>
            string.IsNullOrWhiteSpace(value) ? fallback : value.Trim();
        static string Digits(string value) => new(value.Where(char.IsAsciiDigit).ToArray());

        var user = OrDefault(userName, "User");
        var phone = OrDefault(profile?.SupportPhone, "+91 9651698863");
        var whatsapp = profile?.IsSupportWhatsAppSameAsPhone == true
            ? phone : OrDefault(profile?.SupportWhatsAppPhone, phone);
        var dial = (phone.StartsWith('+') ? "+" : "") + Digits(phone);
        var whatsappText = OrDefault(profile?.SupportWhatsAppText,
            "Hi showTime Team, I'm {user}. I need support. Please help me with my request.")
            .Replace("{user}", user);
        var email = OrDefault(profile?.SupportEmail, "support@showtime.com");
        var subject = OrDefault(profile?.SupportEmailSubject, "showTime Support Request");
        var body = OrDefault(profile?.SupportEmailText,
            "Hi showTime Team, I'm {user}. I need support. Please help me with my request.")
            .Replace("{user}", user);
        return new($"tel:{dial}",
            $"https://wa.me/{Digits(whatsapp)}?text={Uri.EscapeDataString(whatsappText)}",
            $"mailto:{email}?subject={Uri.EscapeDataString(subject)}&body={Uri.EscapeDataString(body)}");
    }
}
