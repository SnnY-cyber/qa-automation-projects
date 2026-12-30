\## Bug 1: Eksi miktarla sipariş verilebiliyor



POST /orders'a şunu gönderdim:

{"product\_id": 2, "quantity": -1}



Miktar en az 1 olmalı, 400 dönmesi lazımdı. 201 döndü ve sipariş oluştu, total -300.



quantity 0 olunca 400 dönüyor, eksi sayılar kontrol edilmiyor.

Bu haliyle müşteri eksi tutarlı sipariş açabiliyor.

## Bug 2: %10 indirim siparişe kaydedilmiyor



POST /orders'a şunu gönderdim:

{"product\_id": 1, "quantity": 10}



Cevapta total 450 geldi, indirim doğru.

Sonra GET /orders ile baktım, aynı siparişte total 500 yazıyor.



İkisinde de 450 olmalıydı. Müşteriye 450 gösteriliyor ama sipariş 500 olarak kayıtlı.

## Bug 3: Kullanıcı başkasının siparişini görebiliyor



1 numaralı sipariş ayse-key ile oluşturuldu.

mehmet-key ile GET /orders/1 gönderdim, 200 döndü ve siparişin bilgileri geldi.



403 ya da 404 dönmeliydi. Adresteki numarayı değiştiren herkes başkasının siparişini görebilir.

## Bug 4: Aynı sipariş iki kere oluşuyor



POST /orders'a aynı isteği iki kere gönderdim:

{"product\_id": 3, "quantity": 1, "reference": "test-1"}



İlkinde id 4, ikincisinde id 5 geldi, yani iki ayrı sipariş oluştu.



reference aynı olduğu için ikinci sipariş oluşmamalıydı. Butona iki kere basan müşteri iki kere öder.

