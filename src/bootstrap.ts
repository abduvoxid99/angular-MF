// Angular komponentini React container uchun wrapper
// Bu fayl Angular app ni bootstrap qiladi va React container uchun ishlatiladi

// Container uchun mount funksiyasi
export default function mount(el: HTMLElement): void {
  // Angular app ni mount qilish uchun elementga app-root qo'shamiz
  el.innerHTML = "<angular-app-root></angular-app-root>";

  // Zone.js va Angular ni import qilamiz
  // Zone.js ni birinchi yuklash kerak
  import("zone.js")
    .then(() => {
      return Promise.all([
        import("@angular/compiler"),
        import("@angular/platform-browser"),
      ]);
    })
    .then(([, { bootstrapApplication }]) => {
    import("./app.component").then(({ AppComponent }) => {
      import("@angular/core").then(({ provideZoneChangeDetection }) => {
        bootstrapApplication(AppComponent, {
          providers: [provideZoneChangeDetection({ eventCoalescing: true })],
        })
          .then(() => {
            console.log("Angular app mounted");
          })
          .catch((err: any) => console.error("Angular bootstrap error:", err));
      });
    });
  });
}
