// Bu fayl faqat standalone ishlatish uchun (development)
// Container da bu fayl ishlatilmaydi, faqat bootstrap.ts expose qilinadi

// Zone.js va Angular ni dynamic import qilamiz
// Zone.js ni birinchi yuklash kerak
import("zone.js")
  .then(() => {
    return Promise.all([
      import("@angular/compiler"),
      import("@angular/platform-browser"),
      import("./app.component"),
    ]);
  })
  .then(([, { bootstrapApplication }, { AppComponent }]) => {
  import("@angular/core").then(({ provideZoneChangeDetection }) => {
    const rootElement = document.querySelector("angular-app-root");
    if (rootElement) {
      bootstrapApplication(AppComponent, {
        providers: [provideZoneChangeDetection({ eventCoalescing: true })],
      }).catch((err: any) => console.error("Angular bootstrap error:", err));
    }
  });
});
