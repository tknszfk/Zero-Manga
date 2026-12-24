// สร้างรายการภาพของตอนจากโฟลเดอร์ images/<id>/<ตอน>/001.webp
// ตัวอย่างใน "chapters":  "1": pages("MyComic", 1, 20)
function pages(id, chapter, count, ext = "webp") {
    return Array.from({ length: count }, (_, i) =>
        `images/${id}/${chapter}/${String(i + 1).padStart(3, "0")}.${ext}`);
}

// ข้อมูลมังงะ (แหล่งเดียว) — เพิ่มเรื่อง/ตอนใหม่ที่ไฟล์นี้ที่เดียว
const COMICS = {
  "TheDivineDemonsGrandAscension": {
    "id": "TheDivineDemonsGrandAscension",
    "name": "The Divine Demon’s Grand Ascension",
    "cover": "https://www.sing-manga.com/wp-content/uploads/2025/10/The-Divine-Demons-Grand-Ascension.webp",
    "synopsis": "เมื่อพวกมันรวมกัน โลกจึงขนานนามว่า “ตำหนักมาร” และบัดนี้ ในสถานศักดิ์สิทธิ์แห่งเหล่ามารทั่วหล้า “เทวมาร” ผู้จะกลืนกินทุกสิ่งในยุทธภพก็ ได้ลืมตาตื่นขึ้นแล้ว!",
    "genres": [
      "Action",
      "Fantasy",
      "Martial Arts"
    ],
    "rating": 9.1,
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": {
      "1": [
        "https://images-delivery.com/a18927f6-05d6-4904-b211-19733dfdd3a1.webp",
        "https://images-delivery.com/3f694846-f5a9-45e6-b361-d673775e7dd7.webp",
        "https://images-delivery.com/6d23fd10-3194-46a2-bfaf-1dc711eede94.webp",
        "https://images-delivery.com/d71ffda4-9262-4ccc-ac1b-1d410cc52c23.webp",
        "https://images-delivery.com/9fdfd814-3e9e-48ad-a5e2-562aa0e18f51.webp",
        "https://images-delivery.com/aba6dec7-7cf0-48e5-90c6-b4d285f3bc7c.webp",
        "https://images-delivery.com/58c72a3a-9942-425a-a720-f18d02133c86.webp",
        "https://images-delivery.com/bb4b7bd9-d980-4be6-9a0c-d1e1dbbfa824.webp",
        "https://images-delivery.com/5a9644e0-3377-4a3e-97dc-da1afe147830.webp",
        "https://images-delivery.com/6a88b003-1e25-46f3-ae13-c2ed907f6472.webp",
        "https://images-delivery.com/af268d89-262a-4162-a45d-7eda16810804.webp",
        "https://images-delivery.com/e0918704-2914-45a7-8bf8-24d89ff9d091.webp",
        "https://images-delivery.com/7b2f562f-416f-4367-8b3f-2eb6cc9d7399.webp",
        "https://images-delivery.com/4ab8dbb7-1b51-4afe-ab52-3707b20289f1.webp",
        "https://images-delivery.com/4730c266-258f-4d97-bc97-5b4ad9917629.webp",
        "https://images-delivery.com/06a8136b-8a69-47fb-9b90-e1c673d19126.webp",
        "https://images-delivery.com/a7eaa362-ade5-49c5-b648-f1774b864cec.webp",
        "https://images-delivery.com/444975a3-2456-4793-a0db-f9c50ac4a8c0.webp"
      ],
      "2": [
        "https://images-delivery.com/4c442d81-6f09-4f96-a13d-9ace0e6b86ea.webp",
        "https://images-delivery.com/4b7cb362-5d31-4233-8a75-0680c44dc144.webp",
        "https://images-delivery.com/3b166d39-8c8d-4e9c-9595-08dba4e76dda.webp",
        "https://images-delivery.com/7a146a88-b9c6-4711-ace8-eafb469024cc.webp",
        "https://images-delivery.com/59103974-51e6-4ae2-b936-8ff1040214ee.webp",
        "https://images-delivery.com/37014f75-0550-492a-9f07-1ae83b521d7f.webp",
        "https://images-delivery.com/cd6a071f-003d-4964-a843-0a848770c9f7.webp",
        "https://images-delivery.com/8c51b34e-e631-421a-b656-81a94fa93ef5.webp",
        "https://images-delivery.com/487ead76-a92f-4d4f-8451-2b799834cb53.webp",
        "https://images-delivery.com/88409045-4379-4c1e-8465-12fda92d113f.webp"
      ]
    }
  },
  "TheMadDogoftheDukesEstate": {
    "id": "TheMadDogoftheDukesEstate",
    "name": "The Mad Dog of the Duke’s Estate",
    "cover": "https://www.sing-manga.com/wp-content/uploads/2025/09/The-Mad-Dog-of-the-Dukes-Estate.webp",
    "synopsis": "The Mad Dog of the Duke’s Estate ในชาติก่อน ฉันเคยเป็นหมาใส่ปลอกคอที่ซื่อสัตย์… แต่ชาตินี้ จะเป็นหมาบ้าให้ดู !เขาเคยเป็นดาบให้ราชาผู้บ้าคลั่ง สุดท้ายกลับถูกหักหลังและสิ้นใจด้วยน้ำมือของเพื่อนสนิท… แล้วพอตื่นขึ้นมาอีกที… กลับพบว่าตัวเองมาเกิดใหม่ในร่างของหลานชายคนเล็กของเพื่อนคนนั้น ไม่เอาแล้วชีวิตแบบเดิม ไม่เอาทั้งปลอกคอ ความภักดี หรือชะตากรรมที่ถูกขีดไว้ ในชาตินี้… เขาจะใช้ชีวิตอย่างอิสระ ใช้ชีวิตแบบหมาบ้าที่ไม่มีใครควบคุมได้อีกต่อไปฉันชดใช้หมดแล้วในชาติก่อน… ชาตินี้ ขอเป็นหมาบ้าให้โลกจำ !",
    "genres": [
      "Romance",
      "Drama",
      "Revenge"
    ],
    "rating": 8.7,
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": {
      "1": [
        "https://images-delivery.com/e50f4913-27a3-44a3-a714-94eb4f4465bf.webp",
        "https://images-delivery.com/fa6deb76-7be2-491e-9398-4251999b1eb1.webp",
        "https://images-delivery.com/d4e17c4c-6f43-4d62-b6c1-9bf3643b8990.webp",
        "https://images-delivery.com/6ae4126e-5df3-4af6-88f4-085fc7e9d2ae.webp",
        "https://images-delivery.com/a586a4b7-ed73-4170-afef-99b93e064b8e.webp",
        "https://images-delivery.com/218dcfd2-de0c-40fa-8afd-3899b65141f1.webp",
        "https://images-delivery.com/1abc9c1d-8ea7-4bc6-b7e3-186bbf9eef35.webp",
        "https://images-delivery.com/f51230ac-fc8a-498b-9e22-b5c55981da1d.webp",
        "https://images-delivery.com/cc992c08-cded-4b4a-8ab3-79b6f17de9c9.webp",
        "https://images-delivery.com/8be9053d-98c5-42d6-ba06-d8bea6016a0a.webp",
        "https://images-delivery.com/0fb8ec29-ae3d-4cae-82c6-ea14c6396c68.webp",
        "https://images-delivery.com/b5d03ac2-74fc-4e9f-b600-b5d7786469a5.webp",
        "https://images-delivery.com/5201d887-1ade-46ac-9106-fa87f5af4418.webp",
        "https://images-delivery.com/f7adbb52-8ff6-437f-93fb-75fa27bf9eb4.webp",
        "https://images-delivery.com/31cb08c1-6f5f-41cd-b4fb-56e57bb465ff.webp",
        "https://images-delivery.com/12072884-6337-4fa6-bb45-7be9fcbe74e3.webp",
        "https://images-delivery.com/314b03fc-9e6e-4b06-84bc-c82a1d7fe3c2.webp",
        "https://images-delivery.com/acc73e18-2ab7-49dc-9bd4-aac34da5628e.webp",
        "https://images-delivery.com/b0c775bb-3f51-4e28-9f99-ba9746834dfc.webp",
        "https://images-delivery.com/5778bfb4-7c3c-4d49-a0d4-c956b42730cb.webp",
        "https://images-delivery.com/12b7d4cb-59f1-4b86-9aa6-61c0763fb45b.webp",
        "https://images-delivery.com/e4aa706e-4d71-4e98-8dc1-38885c5564d9.webp",
        "https://images-delivery.com/1023a034-119a-49de-a4f0-2c409c6f2b88.webp",
        "https://images-delivery.com/1269c5f6-fce9-4ab5-9bc3-774cf235b9e3.webp"
      ],
      "2": [
        "https://images-delivery.com/a39fae73-a2e3-4425-aeb3-cf04ee2dd2cf.jpg",
        "https://images-delivery.com/6bbe3323-90d4-425d-8a15-38306610b4e1.jpg",
        "https://images-delivery.com/8bb7aeec-31a9-4ded-b3b1-7d4b0246ef30.jpg",
        "https://images-delivery.com/5c4aa6e4-8e71-4dc3-b5cd-17e28f923369.jpg",
        "https://images-delivery.com/6e4db0a9-3a9f-4387-ba75-fcac4d923c80.jpg",
        "https://images-delivery.com/d6152b49-beb4-4b9d-b677-02d5547fb3ea.jpg",
        "https://images-delivery.com/2d087965-3b2f-4b85-98d9-f11b27b86443.jpg"
      ]
    }
  },
  "RealityQuest": {
    "id": "RealityQuest",
    "name": "Reality Quest",
    "cover": "https://manga-lc.net/wp-content/uploads/2023/01/Reality-Quest-193x278.jpg",
    "synopsis": "เรื่องย่อ : Reality Quest  เนื่องจากการขู่เข็ญของโรงเรียนที่จะเอาไอเทมเกมมาให้เขา ฮา โดวาน รถรับส่งเกมที่โชคร้าย เสียชีวิตหลังจากเล่นเกมทั้งคืนเป็นเวลาหนึ่งสัปดาห์ ทันทีที่เขาตาย เขาได้เกิดใหม่ในห้องเรียนหนึ่งสัปดาห์ก่อนที่เขาจะตาย… ทุกอย่างก็เหมือนเดิมในวันนั้น สิ่งเดียวที่เปลี่ยนไปคือลอยอยู่ต่อหน้าเขา! อะไร? ใช้ทักษะของเกมที่เล่นมาจนถึงตอนนี้เพื่อเอาชนะคนพาล…?!?!",
    "genres": [
      "Action",
      "Comedy",
      "Drama",
      "Fantasy",
      "School Life"
    ],
    "rating": 9.6,
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": {
      "1": [
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-1.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-2.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-3.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-4.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-5.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-6.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-7.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-8.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-9.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-10.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-11.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-12.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-13.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-14.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-15.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-16.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-17.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-18.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-19.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-20.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-21.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-22.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-23.jpg",
        "https://mangaclaw.com/5353bRtXVhcImaPJznE/new_image-24.jpg"
      ]
    }
  },
  "EternallyRegressingKnight": {
    "id": "EternallyRegressingKnight",
    "name": "Eternally Regressing Knight",
    "cover": "https://manga-lc.net/wp-content/uploads/2025/09/Eternally-Regressing-Knight.jpg-copy-193x278.webp",
    "synopsis": "ยังไม่มีเรื่องย่อ",
    "genres": [],
    "rating": "-",
    "status": "-",
    "type": "-",
    "chapters": {
      "1":[
        "https://comicgo.to/api/v1/media/chapter-page/01a29917-dd46-722d-8211-c485b83b5ef4/0?v=30777189f85eb416",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/002-29c688813827b1fa.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/003-c54420ef65e1740b.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/004-283050f29a6a4f8b.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/005-4fb75a382c48fab3.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/006-7812e29c4a23433a.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/007-d163bdc7c30bc596.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/008-8777620967515a8e.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/009-c1735cd6ab3d2920.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/010-5cd94a44e6635a24.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/011-c47af5f950186234.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/012-68173a9a146f2a3c.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/013-b84424cab21f1411.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/014-ec6145e73d2a7f61.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/015-1affb93bf6ce153e.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/016-95708e3e270947f8.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/017-a48cbd5f296eea14.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/018-4ab2f322b46e52b6.webp",
        "https://cdn.comicgo.to/chapters/01a29917-dd46-722d-8211-c485b83b5ef4/019-8da32772f1180752.webp",
        "https://comicgo.to/api/v1/media/chapter-page/01a29917-dd46-722d-8211-c485b83b5ef4/19?v=e44637960096173e",
      ]
    }
  },
    "Myst Might Mayhem ลับลางลวง": {
    "id": "Myst Might Mayhem ลับลางลวง",
    "name": "Myst Might Mayhem ลับลางลวง",
    "cover": "https://mangablackcat.com/storage/1386/conversions/01M3FAHNKEXP3HVBZ7VDERYXNN-large.webp",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action", "Revenger","Murim"],
    "rating": "10",
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": {
      "1": [
        "https://comicgo.to/api/v1/media/chapter-page/01a26953-d173-7410-9136-e5356c9219f9/0?v=d775c9b445d79be0",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/002-82c3775592f60b8b.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/003-f12a46d73d77aa75.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/004-4b2856da92d75846.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/005-8ad2b2657703aa9e.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/006-e721f7c1e0290075.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/007-567aa5a649cba355.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/008-caf4236a1930bdc6.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/009-ccee141c16419775.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/010-9668c2086e1d9d52.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/011-663c73d1434ea817.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/012-6f56ebc454ad52fb.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/013-271e88cb5388222b.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/014-b97fd3640ad538ad.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/015-0a28b91a30f789bf.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/016-ff7ed8a5d0c4b61c.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/017-7a76248c604fbce0.webp",
        "https://cdn.comicgo.to/chapters/01a26953-d173-7410-9136-e5356c9219f9/018-f3c53f600b0009a4.webp",

      ]
    }
  },
  "The Heavenly Demon Wrecks the Tower":{
    "id":"The Heavenly Demon Wrecks the Tower",
    "name":"The Heavenly Demon Wrecks the Tower",
    "cover":"https://cdn.comicgo.to/covers/01a270b8-3a1b-712f-8feb-99a449717090/955bdbde-sm.avif",
    "synopsis":"เรื่องย่อ",
    "genners":["Action",
      "Fantasy", 
      "Martial Arts"],
    "rating": "10",
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters":{
      "1":[
        "https://comicgo.to/api/v1/media/chapter-page/01a27137-d342-7a91-b16c-9a0ecc5530fc/0?v=ce550622480d848c",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/002-d33c3c7e4d2e97ff.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/003-01960f08fbdd257f.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/004-d300b704e68c7ba1.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/005-084956c6c0666c90.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/006-2715bf4fddab6def.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/007-eed995f3717efffb.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/008-f4ab96a8fb8df65f.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/009-9e02c60fb1c469d4.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/010-f324348d1b8d0e74.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/011-6bd69744934587ce.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/012-1d442e84d7b83434.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/013-cdddd6856e25146b.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/014-58cb964ab04b549e.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/015-e11bbd8583e0c422.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/016-3308020c255b173b.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/017-fe1c4a0375c719b5.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/018-346c579ca8f1c2c3.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/019-e0ad9db82634c9ab.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/020-927a4704ce4f80dc.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/021-5f4eae0a69187e1d.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/022-c2d63dee0b65081c.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/023-f3ef3168310c7d08.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/024-17436683bf154b77.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/025-ca9eb6b0e254c3d6.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/026-e5ce5ee87b6f1104.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/027-8d148212e5140717.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/028-e0fa08aaca91951d.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/029-5d82b5c5d77a3454.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/030-fac2c39e330aa42d.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/031-9d08ed85741e5ba9.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/032-891f383a610f7438.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/033-ed4e8e7ff7e0bb09.webp",
        "https://cdn.comicgo.to/chapters/01a27137-d342-7a91-b16c-9a0ecc5530fc/034-b55d17a9205bd991.webp",
        "https://comicgo.to/api/v1/media/chapter-page/01a27137-d342-7a91-b16c-9a0ecc5530fc/34?v=77b5931c59777bfc",
      ]
    }
  },
    "SPY x FAMILY": {
    "id": "SPY x FAMILY",
    "name": "SPY x FAMILY",
    "cover": "https://cdn.comicgo.to/covers/01a26867-f88b-7342-8f36-5c69ee7a4a7b/a0d98337-sm.avif",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action", "Comedy"],
    "rating": "9",
    "status": "Ongoing",
    "type": "Manga",
    "chapters": {
    }
  },
    "เหนือฟ้าใต้หล้าข้าคือผู้พิชิต": {
    "id": "เหนือฟ้าใต้หล้าข้าคือผู้พิชิต",
    "name": "เหนือฟ้าใต้หล้าข้าคือผู้พิชิต",
    "cover": "https://cdn.comicgo.to/covers/01a26878-c727-7466-b7dc-f710dd4eda6b/f948a50b-sm.avif",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action", "Murim"],
    "rating": "-",
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": { 
    }
  },
    "Baek XX": {
    "id": "Baek XX",
    "name": "Baek XX",
    "cover": "https://cdn.comicgo.to/covers/01a2686c-b7b9-7da5-8ff0-62ab658e6bec/b3050e20-sm.avif",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action"],
    "rating": "-",
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": {
    }
  },
    "หยุดนะจอมมาร ฮีโร่ล้อมไว้หมดแล้ว": {
    "id": "หยุดนะจอมมาร ฮีโร่ล้อมไว้หมดแล้ว",
    "name": "หยุดนะจอมมาร ฮีโร่ล้อมไว้หมดแล้ว",
    "cover": "https://cdn.comicgo.to/covers/01a27147-a32c-7d37-b7c0-9314b0cb94be/868b8f95-sm.avif",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action", "Comedy"],
    "rating": "-",
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": {
    }
  },
    "The Return of the Disaster-Class Hero":{
    "id": "The Return of the Disaster-Class Hero",
    "name": "The Return of the Disaster-Class Hero",
    "cover": "https://cdn.comicgo.to/covers/01a2686c-7b40-7410-9e8d-15c90ea989f4/a53db5eb-sm.avif",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action", "Comedy"],
    "rating": "-",
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": {
    }
  },
    "Sha-MONEY-ism": {
    "id": "Sha-MONEY-ism",
    "name": "Sha-MONEY-ism",
    "cover": "https://cdn.comicgo.to/covers/01a29603-232d-74b8-a133-d5fd575dc8f5/34f29402-sm.avif",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action"],
    "rating": "-",
    "status": "Ongoing",
    "type": "Manhwa",
    "chapters": {
    }
  },
    "ฉันแต่งงานกับมังกรที่ฉันฆ่า": {
    "id": "ฉันแต่งงานกับมังกรที่ฉันฆ่า",
    "name": "ฉันแต่งงานกับมังกรที่ฉันฆ่า",
    "cover": "https://cdn.comicgo.to/covers/01a26863-c1e1-74c4-a57d-087f13f23317/2214ddeb-sm.avif",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action", "Comedy"],
    "rating": "-",
    "status": "Ongoing",
    "type": "Manga",
    "chapters": {
    }
  },
      "หวนคืนสู่ฮวาซาน": {
    "id": "หวนคืนสู่ฮวาซาน",
    "name": "หวนคืนสู่ฮวาซาน",
    "cover": "https://cdn.comicgo.to/covers/01a26868-c23c-7210-ad7d-84869db2c126/350f8fe5-sm.avif",
    "synopsis": "เรื่องย่อ",
    "genres": ["Action", "Comedy"],
    "rating": "-",
    "status": "Ongoing",
    "type": "Manga",
    "chapters": {
    }
  },
};
const POPULAR_IDS = ["TheDivineDemonsGrandAscension","TheMadDogoftheDukesEstate"];

const COMIC_LIST = Object.values(COMICS);
function getComic(id) { return Object.hasOwn(COMICS, id) ? COMICS[id] : null; }
function chapterNumbers(c) { return Object.keys(c.chapters).map(Number).sort((a, b) => a - b); }
function latestChapter(c) { const n = chapterNumbers(c); return n.length ? n[n.length - 1] : 0; }
function esc(s) { return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }