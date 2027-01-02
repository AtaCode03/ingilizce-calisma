/* Cloudflare Pages Middleware — İçerik ve uygulama dosyaları için oturum koruması */

import { getSessionUser, jsonRes } from "./_lib/crypto.js";

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const path = url.pathname;

  // API uçları kendi yetkilendirmesini uygular
  if (path.startsWith("/api/auth/")) {
    return next();
  }

  // Herkese açık statik varlıklar (giriş ekranı stilleri ve yazı tipleri)
  if (
    path === "/style.css" ||
    path === "/favicon.ico" ||
    path.startsWith("/font/")
  ) {
    return next();
  }

  const user = await getSessionUser(request, env);

  if (path === "/login.html") {
    if (user) {
      return Response.redirect(new URL("/", url.origin), 302);
    }
    return next();
  }

  // Veri dosyaları (/data/*.js) ve uygulama betiği (/app.js) oturumsuz indirilmez
  if (path.startsWith("/data/") || path === "/app.js") {
    if (!user) {
      return jsonRes({ error: "Oturum gerekli." }, 401);
    }
    return next();
  }

  // Ana sayfa ve diğer HTML yolları giriş ekranına yönlendirilir
  if (path === "/" || path === "/index.html" || path.endsWith(".html")) {
    if (!user) {
      return Response.redirect(new URL("/login.html", url.origin), 302);
    }
  }

  return next();
}
