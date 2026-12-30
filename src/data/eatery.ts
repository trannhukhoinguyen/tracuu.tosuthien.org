export interface EateryLocation {
  name: string;
  lat: number;
  lng: number;
  address: string;
  phone?: string;
  website?: string;
}

// Hàm phụ trợ để gắn thêm thuộc tính cho một chuỗi (nếu cần dùng cho nhiều chuỗi)
// Khai báo hàm với Generic <T> và nhớ thêm từ khóa 'export'
export const withWebsite = <T extends EateryLocation>(
  places: T[],
  website: string
): (T & { website: string })[] => {
  return places.map((place) => ({
    ...place,
    website,
  }));
};
export const chainKhoi = [
  {
    name: "Bánh mì chay KHÔI | Cách Mạng Tháng Tám",
    lat: 0,
    lng: 0,
    address: "",
    phone: "342C Cách Mạng Tháng Tám, phường 9",
  },
  {
    name: "Bánh mì chay KHÔI | Trần Bình Trọng",
    lat: 0,
    lng: 0,
    address: "",
    phone: "126 Trần Bình Trọng, phường 2",
  },
  {
    name: "Bánh mì chay KHÔI | Lý Thường Kiệt",
    lat: 0,
    lng: 0,
    address: "",
    phone: "207 Lý Thường Kiệt",
  },
  {
    name: "Bánh mì chay KHÔI | Huỳnh Văn Bánh",
    lat: 0,
    lng: 0,
    address: "",
    phone: "61 Huỳnh Văn Bánh, phường 15",
  },
  {
    name: "Bánh mì chay KHÔI | Nguyễn Văn Thương",
    lat: 0,
    lng: 0,
    address: "",
    phone: "117 Nguyễn Văn Thương",
  },
  {
    name: "Bánh mì chay KHÔI | Trường Sa",
    lat: 0,
    lng: 0,
    address: "",
    phone: "338 Trường Sa",
  },
  {
    name: "Bánh mì chay KHÔI | Cách Mạng Tháng Tám",
    lat: 0,
    lng: 0,
    address: "",
    phone: "429 Cách Mạng Tháng Tám",
  },
  {
    name: "Bánh mì chay KHÔI | Lê Đức Thọ",
    lat: 0,
    lng: 0,
    address: "",
    phone: "197 Lê Đức Thọ",
  },
  {
    name: "Bánh mì chay KHÔI | Tôn Đản",
    lat: 0,
    lng: 0,
    address: "",
    phone: "204 Tôn Đản",
  },
  {
    name: "Bánh mì chay KHÔI | Lê Văn Lương",
    lat: 0,
    lng: 0,
    address: "",
    phone: "231 Lê Văn Lương",
  },
  {
    name: "Bánh mì chay KHÔI | Tân Quý",
    lat: 0,
    lng: 0,
    address: "",
    phone: "44B Tân Quý",
  },
  {
    name: "Bánh mì chay KHÔI | Nguyễn Phúc Chu",
    lat: 0,
    lng: 0,
    address: "",
    phone: "22 Nguyễn Phúc Chu",
  },
  {
    name: "Bánh mì chay KHÔI | Bông Sao",
    lat: 0,
    lng: 0,
    address: "",
    phone: "125 Bông Sao",
  },
  {
    name: "Bánh mì chay KHÔI | Lạc Long Quân",
    lat: 0,
    lng: 0,
    address: "",
    phone: "101 Lạc Long Quân",
  },
  {
    name: "Bánh mì chay KHÔI | Thoại Ngọc Hầu",
    lat: 0,
    lng: 0,
    address: "",
    phone: "10C Thoại Ngọc Hầu",
  },
];

export const chainBaXa = [
  {
    name: 'Nhà hàng thuần chay Bà Xã | Pasteur',
    lat: 0,
    lng: 0,
    address: '178/4 Pasteur, phường Bến Nghé',
  },
  {
    name: 'Nhà hàng thuần chay Bà Xã | Trương Định',
    lat: 0,
    lng: 0,
    address: '107K Trương Định, phường Võ Thị Sáu',
  },
  {
    name: 'Nhà hàng thuần chay Bà Xã | Nguyễn Trãi',
    lat: 0,
    lng: 0,
    address: '636 Nguyễn Trãi, phường 7',
  },
  {
    name: 'Nhà hàng thuần chay Bà Xã | Nguyễn Văn Trỗi',
    lat: 0,
    lng: 0,
    address: '21G Nguyễn Văn Trỗi, phường 11',
  },
  {
    name: 'Nhà hàng thuần chay Bà Xã | Hoàng Hoa Thám',
    lat: 0,
    lng: 0,
    address: '160 Hoàng Hoa Thám, phường 12',
  },
];

export const chainBanhMiXanh = [
  {
    name: "Bánh mì XANH - 2B Trần Hưng Đạo",
    lat: 10.769922827022471,
    lng: 106.69664003555883,
    address: "2B Trần Hưng Đạo, phường Bến Thành",
    phone: "0926 195 195",
  },
  {
    name: "Bánh mì XANH - 148B Đề Thám",
    lat: 10.765606278448832,
    lng: 106.69471217289266,
    address: "148B Đề Thám, phường Cầu Ông Lãnh",
    phone: "0923.166.166",
  },
  {
    name: "Bánh mì XANH - 38 Lê Thị Riêng",
    lat: 10.77166615610613,
    lng: 106.69206576931236,
    address: "38 Lê Thị Riêng — Phường Bến Thành, Quận 1",
    phone: "0926.166.166",
  },
  {
    name: "Bánh mì XANH - 15B Nguyễn Thị Minh Khai",
    lat: 10.78618495368136,
    lng: 106.70111023740768,
    address: "15B Nguyễn Thị Minh Khai — Phường Sài Gòn, Quận 1",
    phone: "0926.193.193",
  },
  {
    name: "Bánh mì XANH - 210 Bùi Văn Ba",
    lat: 10.75050599177937,
    lng: 106.73591562209069,
    address: "210 Bùi Văn Ba — Phường Tân Thuận, Quận 7",
    phone: "0925.166.166",
  },
];

export const chainBuddhaChay = [
  {
    name: "Buddha Chay Phi Nhung | Đặng Tất",
    lat: 10.792998399906686,
    lng: 106.68818446453125,
    address: "31 Đặng Tất, phường Tân Định",
  },
  {
    name: "Buddha Chay | Nguyễn Chí Thanh",
    lat: 0,
    lng: 0,
    address: "5 Nguyễn Chí Thanh, phường An Đông",
  },
  {
    name: "Buddha Chay | Phan Văn Trị",
    lat: 0,
    lng: 0,
    address: "499 – 501 Phan Văn Trị, phường An Nhơn",
  },
];

export const chainBepChayPHP = [
  {
    name: "Bếp chay Phạm Hồng Phước | Cách Mạng Tháng Tám",
    lat: 0,
    lng: 0,
    address: "199/15 Cách Mạng Tháng Tám, phường 4",
  },
  {
    name: "Bếp chay Phạm Hồng Phước | Trường Sa",
    lat: 0,
    lng: 0,
    address: "140 Trường Sa, phường 2",
  },
];

export const chainDieu = [
  {
    name: "Cơm chay Diệu Hương - D5",
    lat: 10.806443725075551,
    lng: 106.71387898650757,
    address: "40 D5, Phường 25, Thạnh Mỹ Tây, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi 2 - ĐT745 - Lái Thiêu",
    lat: 10.913042582107428,
    lng: 106.6991170410946,
    address: "90 ĐT745 (Cách Mạng Tháng Tám), Lái Thiêu, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - khu phố Thạnh Bình - Thuận An",
    lat: 10.948170111010379,
    lng: 106.69014572220723,
    address: "32A/1,KP. THÀNH LỢI, P. An Thạnh Thuận An, Bình Dương -0933 789, 247, 32a Cách Mạng Tháng Tám, An Thạnh, Thuận An, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Chánh Nghĩa - Thủ Dầu Một",
    lat: 10.977284715181064,
    lng: 106.66316157313764,
    address: "209a Phường Chánh Nghĩa, Chánh Nghĩa, Thủ Dầu Một, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Hiệp Bình Chánh",
    lat: 10.838511042044408,
    lng: 106.72607749441327,
    address: "Sô 48, Hiệp Bình Chánh, Hiệp Bình, Hồ Chí Minh 700000, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Hội Nghĩa - Bình Cơ",
    lat: 11.105128398502211,
    lng: 106.76257490806583,
    address: "4Q36+XX3, ĐT747, Hội Nghĩa, Bình Cơ, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Huỳnh Văn Lũy",
    lat: 10.993606551086106,
    lng: 106.67419482537053,
    address: "207 Huỳnh Văn Lũy, Phú Lợi, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Huỳnh Văn Nghê",
    lat: 10.830867833186037,
    lng: 106.63663171894005,
    address: "68 Huỳnh Văn Nghệ, Phường 15, Tân Sơn, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - khu phố Thạnh Bình - Thuận An",
    lat: 10.948170111010379,
    lng: 106.69014572220723,
    address: "52/a81 khu phố 10 khu dân cư việt sing Khu phố 10, Thuận An, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Nguyễn Gia Trí",
    lat: 10.804260016127042,
    lng: 106.71467540662435,
    address: "69/28 Nguyễn Gia Trí, Phường 25, Thạnh Mỹ Tây, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Nguyễn Xí",
    lat: 10.813842938369156,
    lng: 106.70931929210535,
    address: "124 Nguyễn Xí, Phường 26, Bình Thạnh, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Nơ Trang Long",
    lat: 10.819650607236053,
    lng: 106.70244517323692,
    address: "420 Nơ Trang Long, Phường 13, Bình Lợi Trung, Hồ Chí Minh 700000, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Phan Huy Ích",
    lat: 10.830815142824926,
    lng: 106.63674973648699,
    address: "25 Phan Huy Ích, Phường 15, Tân Sơn, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - Thoại Ngọc Hầu - Phú Thạnh",
    lat: 10.77953950637922,
    lng: 106.63181981021935,
    address: "196 Thoại Ngọc Hầu, Phú Thạnh, Hồ Chí Minh 72000, Vietnam"
  },
  {
    name: "Cơm chay Diệu Nhi - TL8 - Bình Mỹ",
    lat: 10.977271182070503,
    lng: 106.64366854039383,
    address: "1979 TL8, Bình Mỹ, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Cơm Chay Diệu Quyên - Nguyễn Văn Lạc",
    lat: 10.79252907105521,
    lng: 106.70910745888459,
    address: "95 Nguyễn Văn Lạc, Phường 19, Thạnh Mỹ Tây, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Cơm chay Diệu Thảo - Phan Văn Trị - Bình Thạnh",
    lat: 10.814292167120731,
    lng: 106.69532483192657,
    address: "202 Phan Văn Trị, Phường 11, Bình Thạnh, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Cơm chay Diệu Thoa - Bùi Đình Tuý - Bình Thạnh",
    lat: 10.808118373399813,
    lng: 106.70486698410407,
    address: "136 Bùi Đình Tuý, Phường 12, Bình Thạnh, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Cơm chay Diệu Vy - Huỳnh Đình Hai - Bình Thạnh",
    lat: 10.804154479408517,
    lng: 106.69909780721532,
    address: "65 Huỳnh Đình Hai, Phường 14, Bình Thạnh, Hồ Chí Minh, Vietnam",
  },
  {
    name: 'Chay Diệu Hòa | 18 Đ. Lê Quang Sung, phường 2',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán Chay Diệu Anh | 83C Đ. Lê Quang Sung, phường 2',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Diệu Hòa | 18 Đ. Lê Quang Sung, phường 2',
    lat: 0,
    lng: 0,
    address: '',
  },
];

export const inHCMC = [
  {
    name: "Bếp Chay Diệu An - Thạnh Mỹ Tây",
    lat: 10.790323140184185,
    lng: 106.71545746281751,
    address: "142 Ngô Tất Tố, Phường Thạnh Mỹ Tây, Thạnh Mỹ Tây, Hồ Chí Minh 70000, Vietnam"
  },
  {
    name: "Bếp Chay Mãn Tự - Chợ Lớn",
    lat: 10.754307699467928,
    lng: 106.65333899999999,
    address: "17 Tạ Uyên, Chợ Lớn, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Bếp Chay & Cafe NHÀ MẤY DÌ",
    lat: 10.795621627816905,
    lng: 106.71014635418958,
    address: "80 Xô Viết Nghệ Tĩnh, Phường 21, Thạnh Mỹ Tây, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Quán Chay Nhà Min - Thạnh Mỹ Tây",
    lat: 10.794026020594849,
    lng: 106.70932084047733,
    address: "40 Nguyễn Văn Lạc, Phường 19, Thạnh Mỹ Tây, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Nhàn Chay - Vegetarian - Thạnh Mỹ Tây",
    lat: 10.804204446474891,
    lng: 106.71465439705412,
    address: "69/2/33 Nguyễn Gia Trí, Phường 25, Thạnh Mỹ Tây, Hồ Chí Minh, Vietnam"
  },
  {
    name: "Cơm Chay Tịnh Độ - Võ Duy Ninh",
    lat: 10.790802563310706,
    lng: 106.71730894332813,
    address: "140 Võ Duy Ninh, Phường 22, Thạnh Mỹ Tây, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Cơm chay Thiên Phúc - Nguyễn Hữu Cảnh",
    lat: 10.796361085058658,
    lng: 106.7185303676004,
    address: "131A Nguyễn Hữu Cảnh, Phường 22, Thạnh Mỹ Tây, Hồ Chí Minh 70000, Vietnam",
  },
  {
    name: "Cơm chay Thiên Phúc - Ung Văn Khiêm",
    lat: 10.803547851136415,
    lng: 106.72167004534865,
    address: "284B Ung Văn Khiêm, Phường 25, Thạnh Mỹ Tây, Hồ Chí Minh 700000, Vietnam",
  },
  {
    name: "Quán Cơm Chay Thiên Phúc - QL50 - Bình Hưng",
    lat: 10.721918388437514,
    lng: 106.65575195380862,
    address: "PMC4+996, QL50, Bình Hưng, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Bếp Chay Tuệ My - Đinh Bộ Lĩnh - Bình Thạnh - Hồ Chí Minh",
    lat: 10.814530019030787,
    lng: 106.70973944232868,
    address: "337C Đinh Bộ Lĩnh, Phường Bình Thạnh, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Cơm chay Bình An - Nguyễn Xí - Bình Lợi Trung - Hồ Chí Minh",
    lat: 10.81796638554554,
    lng: 106.70570612264487,
    address: "230 Nguyễn Xí, Bình Lợi Trung, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Quán chay Hồ Gia - Phạm Văn Đồng - Hiệp Bình Chánh - tp.Thủ Đức - Hồ Chí Minh",
    lat: 10.834588657387625,
    lng: 106.7285586229595,
    address: "850 Phạm Văn Đồng, phường Hiệp Bình Chánh, tp.Thủ Đức, Hồ Chí Minh, Vietnam",
  },
  {
    name: "Bún Riêu Chay chùa An Lạc - Phạm Văn Đồng - Hiệp Bình - Hồ Chí Minh",
    lat: 10.837523951864233,
    lng: 106.73361656531925,
    address: "RPQM+2C5, Hiệp Bình, Hồ Chí Minh, Vietnam",
  }
];

export const inDalat = [
  {
    name: "Quán Chay Tu Tâm - An Sơn - Đà Lạt",
    lat: 11.924688628729832,
    lng: 108.42419035256773,
    address: "B2 kqh An Sơn, Xuân Hương - Đà Lạt, Lâm Đồng, Vietnam",
  },
  {
    name: "Ẩm thực chay Hoàng Nhi - phường 2 - Đà Lạt",
    lat: 11.947734851170857,
    lng: 108.44019505565586,
    address: "96 Đường Bùi Thị Xuân, Phường 2, Xuân Hương - Đà Lạt, Lâm Đồng, Vietnam",
  },
];

export const inTayNinh= [
  {
    name: "Cơm Chay - Điện Biên Phủ cắt Bời Lời - Tây Ninh",
    lat: 11.34259179532141,
    lng: 106.12824868027224,
    address: "42 Điện Biên Phủ, Ninh Sơn, Bình Minh, Tây Ninh, Vietnam",
  },
  {
    name: "Quán chay An Nhiên - Trần Hưng Đạo - Tây Ninh",
    lat: 11.320927016191503,
    lng: 106.09833613330362,
    address: "227 Trần Hưng Đạo, Khu phố 1, Tân Ninh, Tây Ninh, Vietnam",
  },
];

export const newPlaces = [
  {
    name: 'Be An Vegetarian | Saigon Garden',
    lat: 10.773616593197547,
    lng: 106.70392050859495,
    address: '99 Nguyễn Huệ, phường Sài Gòn',
  },
  {
    name: 'Be An Vegetarian - Cafe',
    lat: 10.784703762179817,
    lng: 106.69783687143152,
    address: '11B Trần Cao Vân, phường Sài Gòn',
  },
  {
    name: 'Bon’s Vegan Bistro',
    lat: 10.770432066622234,
    lng: 106.7020455222029,
    address: '89/8 Hàm Nghi',
  },
  {
    name: 'Om Eatery - Ẩm thực chay',
    lat: 10.78919871624753,
    lng: 106.69082692035235,
    address: '80 Đinh Công Tráng, phường Tân Định',
  },
  {
    name: 'Nấm - Vegetarian Bistro',
    lat: 10.7890321771519,
    lng: 106.69158682035227,
    address: '67C Đinh Công Tráng, phường Tân Định',
  },
  {
    name: 'Heal & Celeb',
    lat: 10.793685457624843,
    lng: 106.68675599336726,
    address: '27/1 Nguyễn Văn Nguyễn, phường Tân Định',
  },
  {
    name: 'Chay Quán Âm',
    lat: 10.794038896488384,
    lng: 106.6867571915165,
    address: '212/258 Nguyễn Văn Nguyễn, phường Tân Định',
  },
  {
    name: 'Nhà hàng chay Phương Mai',
    lat: 10.789339794525915,
    lng: 106.69209083754669,
    address: '82/86F Võ Thị Sáu, phường Tân Định',
  },
  {
    name: 'Nhà hàng chay Thiền Trúc',
    lat: 10.793958174556618,
    lng: 106.69022257987466,
    address: '41/5 Trần Nhật Duật, phường Tân Định',
  },
  {
    name: 'Budha Chay Phi Nhung',
    lat: 10.792998399906686,
    lng: 106.68818446453125,
    address: '31 Đặng Tất, phường Tân Định',
  },
  {
    name: 'Mộc Vegetarian Cuisine - Ẩm thực chay Mộc',
    lat: 10.76285451124169,
    lng: 106.6885439798745,
    address: '549 Trần Hưng Đạo, Cầu Kho',
  },
  {
    name: 'De Tham Restaurant - Vietnamese cuisine & vegetarian Food',
    lat: 10.768465527436081,
    lng: 106.69361966453104,
    address: '258 Đề Thám, phường Bến Thành',
  },
  {
    name: 'Nhà hàng chay Ngọc Thọ',
    lat: 10.768768627212959,
    lng: 106.69444776638174,
    address: '175/9 Phạm Ngũ Lão, phường Bến Thành',
  },
  {
    name: 'Nhà hàng chay SEN',
    lat: 0,
    lng: 0,
    address: '171 Nguyễn Thái Học, phường Bến Thành',
  },
  {
    name: 'Vegetarian food TuLi KuSu',
    lat: 0,
    lng: 0,
    address: '102/13 Cống Quỳnh, phường Bến Thành',
  },
  {
    name: 'Buffet chay Cỏ Nội | Khách sạn Bông Sen Sài Gòn',
    lat: 0,
    lng: 0,
    address: 'Tầng 7, 123 Đồng Khởi, phường Bến Nghé',
  },
  {
    name: 'Măng’s Mania Vegetarian Restaurant',
    lat: 0,
    lng: 0,
    address: '86 Nguyễn Huệ, phường Bến Nghé',
  },
  {
    name: 'Cơm chay Thiện Quang 2',
    lat: 0,
    lng: 0,
    address: '15 Nguyễn Trung Ngạn, phường Bến Nghé',
  },
  {
    name: 'Ẩm thực chay An',
    lat: 0,
    lng: 0,
    address: '30 Thái Văn Lung, phường Bến Nghé',
  },
  {
    name: 'La Moi plant-based Restaurant',
    lat: 0,
    lng: 0,
    address: '84 Nguyễn Du, phường Bến Nghé',
  },
  {
    name: 'Shamballa Vegetarian',
    lat: 0,
    lng: 0,
    address: '31 Lý Tự Trọng, phường Bến Nghé',
  },
  {
    name: 'Quán Chay Liên Tỏa - Vegetarian',
    lat: 0,
    lng: 0,
    address: '17C Nguyễn Thị Minh Khai, phường Bến Nghé',
  },
  {
    name: 'Quán Chay Nhà',
    lat: 0,
    lng: 0,
    address: '19/14 Nguyễn Thị Minh Khai, Bến Nghé',
  },
  {
    name: 'Chay Tuệ Marina',
    lat: 0,
    lng: 0,
    address: 'L3A-08, số 2 Tôn Đức Thắng, phường Bến Nghé',
  },
  {
    name: 'Lim Veggie Bistro | 07 Ngô Văn Năm, phường Bến Nghé',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Hikari Vegetarian Cafe | 5/47 Nguyễn Trung Ngạn, phường Bến Nghé',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Đu Đủ Xanh - Tiệm Chay | 178A Hai bà Trưng, Đa Kao',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Pick&Eat Vegetarian Restaurant and Coffee | 69 Mạc Đĩnh Chi, Đa Kao',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Express | 18 Đinh Tiên Hoàng, Đa Kao',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'CHAY GARDEN | 20 Nguyễn Thị Minh Khai, Đa Kao',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Tuệ nhà hàng buffet | 76 Mai Thị Lựu, Đa Kao',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Phước Duyên Chay | 95 Mai Thị Lựu, Đa Kao',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Cela Restaurant | 10  Nguyễn Thành Ý, Đa Kao',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'The Joi Factory | Hẻm 212/2B Nguyễn Trãi',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Tâm Vegetarian Restaurant & Coffee | 168/2 Nguyễn Cư Trinh, phường Cầu Ông Lãnh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Ẩm thực chay Amitaba | 40 Nguyễn Thái Học, phường Cầu Ông Lãnh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán Chay Chị Củ | 4/7 Trần Đình Xu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán chay Mộc Lâm Duyên - Vegetarian Chinese Food | 212B/D9 Nguyễn Trãi, phường Nguyễn Cư Trinh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Phạm Nghiêm Trai | 199 Nguyễn Trãi, phường Nguyễn Cư Trinh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Ẩm thực chay Tuệ | 162 Trần Hưng Đạo, phường Nguyễn Cư Trinh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Hủ tiếu chay Mỹ Tho Cô Ba | A5A Cống Quỳnh, phường Nguyễn Cư Trinh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Tiệm Chay Định Ý | 171B Cống Quỳnh, phường Nguyễn Cư Trinh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay Hoa Ưu Đàm | 8A Nguyễn Cảnh Chân, phường Nguyễn Cư Trinh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'HAPPY PLACE - Ẩm thực chay và Trà Đài Loan | 4 Cao Bá nhạ, phường Nguyễn Cư Trinh',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Ivegan Supershop | 29 Lê Anh Xuân, phường Bến Thành',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán chay Sala | 71C Nguyễn Thị Minh Khai, phường Bến Thành',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán chay Hoa Phát | 186 Nguyễn Trãi, phường Bến Thành',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: '21Grams Vegetarian | 42 Nguyễn Huệ',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Rau Ơi Quán Chay | 55/15 Lê Thị Hồng Gấm, phường Nguyễn Thái Bình',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Cơm chay Giác Đức',
    lat: 0,
    lng: 0,
    address: '492 Nguyễn Đình Chiểu',
  },
  {
    name: 'Quán chay 380 | 380/8 Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Padme Chay | 290/28 Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Lẩu Chay Naro | 290/27 Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Việt Chay | 290/21A Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Vua rau - Buffet Rau | 290/15A Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng Hoan Hỷ Chay | 290/7 Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Lười Giàu Đạm | 22 Lý Chính Thắng, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Tha La | 51 Trần Quốc Toản, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'A Thăng Eatery | 47/9 Trần Quốc Toản, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay Huệ Quang',
    lat: 0,
    lng: 0,
    address: '290/19 Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',
  },
  {
    name: 'Quán chay 235',
    lat: 0,
    lng: 0,
    address: '235 Nam Kỳ Khởi Nghĩa, phường Võ Thị Sáu',
  },
  {
    name: 'Tâm Tâm Vegetarian Restaurant',
    lat: 0,
    lng: 0,
    address: '49C Tú Xương, phường Võ Thị Sáu',
  },
  {
    name: 'Nhà hàng chay Làng Ta | 179 Lý Chính Thắng, phường Võ Thị Sáu',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Garden | 52 Võ Văn Tần, phường 6',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Phở Chay Như | 54 Trương Quyền, phường 6',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Nhân Duyên | 33 Hồ Xuân Hương, phường 6',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay và cà phê Bông Súng | 4 Bà Huyện Thanh Quan, phường 6',
    lat: 0,
    lng: 0,
    address: 'Quán chay Lá | 66/10 Phạm Ngọc Thạch, phường 6',
  },
  {
    name: 'Chay Bodhi | 14/8 Kỳ Đồng, phường 9',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Tiệm chay Nàng Mây | 410/5B Cách Mạng Tháng Tám, phường 9',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Khai Tâm | Chung cư Trần Quang Diệu, Lô A/014 Trần Quang Diệu, phường 12',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay An Phúc | Lê Văn Sỹ',
    lat: 0,
    lng: 0,
    address: '359/65 Lê Văn Sỹ, phường 12',
  },
  {
    name: 'Tuệ Đăng Quang Vegan Restaurant | Chay Tuệ Đăng Quang | Lê Văn Sỹ',
    lat: 0,
    lng: 0,
    address: '63/386 Lê Văn Sỹ, Nhiêu Lộc / hẻm 103 Trần Quang Diệu, phường 14',
  },
  {
    name: 'Quán chay Namo | Nam Kỳ Khởi Nghĩa',
    lat: 0,
    lng: 0,
    address: '255/1 Nam Kỳ Khởi Nghĩa, phường 14',
  },
  {
    name: 'Nhà hàng chay Mộc Nhiên | 868A Trường Sa, phường 14',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay - Chùa Vĩnh Nghiêm | 339 Nam Kỳ Khởi Nghĩa, phường 14',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay Mộc Nhiên | 290/27 Nam Kì Khởi Nghĩa, phường 8',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Cơm tấm chay TUTE | 62/14A Nguyễn Thông, phường 9',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà của Giản | 462/3 Cách Mạng Tháng Tám, phường 11',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay Xanh - Green Vegan Food | 237/40 Đ. Đỗ Thị Lời, phường 11',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Bảo Lam Vegan - Bếp chay vị Hoa | 51/7 Cao Thắng',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Tiệm Chay Heye - Hương Vị Đài Loan | Cao Thắng',
    lat: 0,
    lng: 0,
    address: '27 Cao Thắng',
  },
  {
    name: 'Bánh mì chay Tùy Duyên | Nguyễn Hữu Hào',
    lat: 0,
    lng: 0,
    address: 'Q22 Nguyễn Hữu Hào, phường 9',
  },
  {
    name: 'Nhà hàng chay Nhất Tâm | Nguyễn Hữu Hào',
    lat: 0,
    lng: 0,
    address: 'T6 phường 6, Nguyễn Hữu Hào',
  },
  {
    name: 'Quán Chay Nấm Hân | 218 Tôn Thất Thuyết, phường 3',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'HIDA Chay - Buffet Lẩu Rau Nấm | 183F Tôn Thất Thuyết, phường 4',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Bếp Chay Minh | 26A/243 Đ. Tôn Đản',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán chay Chí Thiện | Đường Bến Vân Đồng, phường 8',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay Phúc Tâm | Tân Vĩnh',
    lat: 0,
    lng: 0,
    address: 'Lô C1 chung cư, Tân Vĩnh, phường 9',
  },
  {
    name: 'Cơm chay Tường Nguyên | Nguyễn Hữu Hào',
    lat: 0,
    lng: 0,
    address: 'Q10 Cư Xá Vĩnh Hội, Nguyễn Hữu Hào, phường 9',
  },
  {
    name: '',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Ẩm thực chay Hoa Đức | oàng Diệu',
    lat: 0,
    lng: 0,
    address: '40 Hoàng Diệu, phường 12',
  },
  {
    name: 'Cơm Chay Hòa | Lê Văn Linh',
    lat: 0,
    lng: 0,
    address: '4 Lê Văn Linh, phường 12',
  },
  {
    name: 'Nhà hàng chay Cỏ Ba Lá | Đoàn Văn Bơ',
    lat: 0,
    lng: 0,
    address: '89 Đoàn Văn Bơ, phường 13',
  },
  {
    name: 'Ẩm thực chay Thiên Ngân | Xóm Chiếu',
    lat: 0,
    lng: 0,
    address: 'C110 Xóm Chiếu, phường 15',
  },
  {
    name: 'Quán chay Liên Phước | Tôn Thất Thuyết',
    lat: 0,
    lng: 0,
    address: 'S13 Tôn Thất Thuyết, phường 18',
  },
  {
    name: 'Bánh mì chay Nấm An Nhiên | 179 Cao Đạt',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Bánh mì chay Nguyễn Trãi | 836 Nguyễn Trãi, phường 14',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán chay Sen Việt | 380 An Dương Vương',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'HAPPY PLACE - Mì chay Đài Loan | 143 Cao Đạt, phường 1',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Tiệm chay Tường Viên | 58 Huỳnh Mẫn Đạt, phường 2',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay Bếp Xanh An Duyên | 10 Nguyễn Tri Phương, phường 6',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Budha Chay | 5 Nguyễn Chí Thanh, phường 9',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Thực Dưỡng Khai Minh | 105B Đ. Ngô Quyền, phường 11',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Hoa Thiện Vegetarian | 1M Bà Triệu, phường 12',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Cơm Chay Thiên Hương Viên | 149 Đ. Lê Quang Sung, phường 2',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán Chay Số 12 | 12. Đ Bình Tiên, phường 3',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Chay An Hương | 221 Đ. Phạm Phú Thứ, phường 4',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay Hồ Lô Gia | 511A Đ. Phạm Văn Chí, phường 7',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán chay Quan Âm | 137/7 Đ. Bình Tiên, phường 8',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán chay Đại Bi 6 | 1016 Đ. Lò Gốm, phường 8',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Tiệm cơm chay Phật Hữu Duyên | 28 Đ. Văn Thân, phường 8',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán Chay Hoàng Phúc | 167A Đ. Văn Thân, phường 8',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán Chay Thảo | 30/11 Nguyễn Đình Chi, phường 9',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Cơm tấm chay An Đông | 228 Đ. Hậu Giang, phường 9',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng ẩm thực chay Tuệ Đăng | 203 Đ. Trần Văn kiểu, phường 10',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Thuyền Ẩm Thực Chay | 529A Đ. Hậu Giang, phường 11',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Lẩu chay Lạc Vân | 306 Đ. Trần Văn Kiểu, phường 1',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Nhà hàng chay Chạm | 240/17 Đ. Nguyễn Văn Luông, phường 11',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: ' Tịnh Mộc Chay | 468/15 Nguyễn Văn Luông, phường 12',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Thiện Hỷ Quán Chay | 1C Đường số 10, phường 13',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'DòuFu Restaurant | 37 Đường số 10, phường 13',
    lat: 0,
    lng: 0,
    address: '',
  },
  {
    name: 'Quán chay Sen Trắng | Bà Hom',
    lat: 0,
    lng: 0,
    address: 'A20 Bà Hom, phường 13',
  },
  {
    name: 'Chay Phùng Duyên | Tân Hòa Đông',
    lat: 0,
    lng: 0,
    address: '33i Tân Hòa Đông, phường 14',
  },
  {
    name: 'Phở Chay 41 | Khu IV',
    lat: 0,
    lng: 0,
    address: '15 Đ. Số 26, Khu IV',
  },
];

export const allEateryPlaces: EateryLocation[] = [
  ...withWebsite(chainBanhMiXanh, 'https://banhmixanh.com/'),
  ...withWebsite(chainKhoi, 'https://banhmichaykhoi.vn/'),
  ...withWebsite(chainBepChayPHP, 'https://www.facebook.com/bepchayphamhongphuoc/'),
  ...chainDieu,
  ...inHCMC,
  ...inDalat,
  ...inTayNinh,
  ...newPlaces,
];
