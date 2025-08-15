class Audience {
    id: number
    name: string
    email: string
    phone: string

    constructor(id: number, name: string, email: string, phone: string){
        this.id = id
        this.name = name
        this.email = email
        this.phone = phone
    }

    getDetails(): void {
        console.log(`
            Mã định danh khán giả: ${this.id}
            Tên khán giả: ${this.name}
            Email: ${this.email}
            Số điện thoại: ${this.phone}`);
    }
}

abstract class Movie {
    id: number
    title: string
    genre: string
    ticketPrice: number
    isShowing: boolean

    constructor(id: number, title: string, genre:string, ticketPrice: number, isShowing: boolean){
        this.id = id
        this.title = title
        this.genre = genre
        this.ticketPrice = ticketPrice
        this.isShowing = isShowing
    }

    startShow(): void {
        this.isShowing = true
    }

    stopShow(): void {
        this.isShowing = false
    }

    abstract calculateTicketCost(quantity: number): number

    abstract getSpecialOffers(): string[]

    abstract getMovieInfo(): string
}

class ActionMovie extends Movie {
    spec: string 
    des: string

    constructor(id: number, title: string, genre:string, ticketPrice: number, isShowing: boolean, spec: string, des: string){
        super(id, title, genre, ticketPrice, isShowing)
        this.spec = spec
        this.des = des
    }

    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity
    }

    getSpecialOffers(): string[] {
        return ["Miễn phí bắp rang", "Tặng poster"]
    }

    getMovieInfo(): string {
        return "Phim hành động gay cấn, kỹ xảo hoành tráng"
    }
}

class ComedyMovie extends Movie {
    spec: string 
    des: string

    constructor(id: number, title: string, genre:string, ticketPrice: number, isShowing: boolean, spec: string, des: string){
        super(id, title, genre, ticketPrice, isShowing)
        this.spec = spec
        this.des = des
    }

    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity
    }

    getSpecialOffers(): string[] {
        return ["Giảm 10% cho nhóm trên 4 người"]
    }

    getMovieInfo(): string {
        return "Phim hài nhẹ nhàng, vui nhộn"
    }
}

class AnimationMovie extends Movie {
    spec: string 
    des: string

    constructor(id: number, title: string, genre:string, ticketPrice: number, isShowing: boolean, spec: string, des: string){
        super(id, title, genre, ticketPrice, isShowing)
        this.spec = spec
        this.des = des
    }

    calculateTicketCost(quantity: number): number {
        return this.ticketPrice * quantity
    }

    getSpecialOffers(): string[] {
        return ["Giảm giá cho trẻ em dưới 12 tuổi"]
    }

    getMovieInfo(): string {
        return "Phim hoạt hình với hình ảnh sống động"
    }
}

class TicketBooking {
    bookingId: number
    audience: string
    movie: string
    quantity: number
    totalPrice: number

    constructor(bookingId: number, audience: string, movie: string, quantity: number, totalPrice: number){
        this.bookingId = bookingId
        this.audience = audience
        this.movie = movie
        this.quantity = quantity
        this.totalPrice = totalPrice
    }

    getDetails(): void {
        console.log(`
            Mã đặt vé: ${this.bookingId}
            Khán giả đặt vé: ${this.audience}
            Phim đã chọn: ${this.movie}
            Số lượng vé: ${this.quantity}
            Tổng giá vé: ${this.totalPrice}`);
    }
}

class Cinema {
    movies: Movie[]
    audiences: Audience[]
    bookings: TicketBooking[]

    constructor(){
        this.movies = []
        this.audiences = []
        this.bookings = []
    }

    addMovie(movie: Movie): void {
        this.movies.push(movie)
    }

    addAudience(name: string, email: string, phone: string): Audience {
        const id = this.audiences.length + 1
        let audience = new Audience(id, name, email, phone)
        this.audiences.push(audience)
        return audience
    }

    cancelMovie(movieId: number): void {
        let findId = this.movies.findIndex(a => a.id === movieId)
        if (findId !== -1){
            this.movies.forEach((movie, index) => {
                if (index === findId){
                    movie.isShowing = false
                }
            })
        }
    }

    listShowingMovies(): void {
        this.movies.filter(movies => movies.isShowing).forEach((movie) => {
            console.log(`Ten phim: ${movie.title} - The loai: ${movie.genre}- Gia ve: ${movie.ticketPrice}`);
        })
    }

    getMovieSpecialOffers(movieId: number): void {
        let movieSpec = this.movies.find(a => a.id === movieId)
        if (movieId !== -1){
            this.movies.forEach((movie, index) => {
                if (index === movieId){
                    console.log(`Uu dai: ${movie.getSpecialOffers()}`)
                }
            })
        }
    }
}

const menu =`
        1. Thêm khán giả mới. 
        2. Thêm phim mới (chọn loại: ActionMovie, ComedyMovie, AnimationMovie).
        3. Đặt vé (chọn khán giả, chọn phim, nhập số lượng vé). 
        4. Ngừng chiếu phim. 
        5. Hiển thị danh sách phim đang chiếu (filter). 
        6. Hiển thị các đặt vé của một khán giả (filter). 
        7. Tính và hiển thị tổng doanh thu (reduce). 
        8. Đếm số lượng từng thể loại phim (reduce hoặc map). 
        9. Tìm kiếm và hiển thị thông tin bằng mã định danh (generic).
        10. Hiển thị ưu đãi của một phim (find).
        11. Thoát chương trình. 
        Nhap lua chon cua ban:`

let choice: number

do {
    choice = parseInt(prompt(menu) || "11")
    switch (choice) {
        case 1: 
            let name = prompt("Nhap ten khan gia: ") || "";
            let email = prompt("Nhap email cua khan gia:") || "";
            let phone = prompt("Nhap so dien thoai cua khan gia: ") || "";
            let cinema = new Cinema();
            let audience = cinema.addAudience(name, email, phone);
            alert(`Khan gia da duoc them: ${audience.name} - ${audience.email} - ${audience.phone}`);
            break
        case 2: 
            let title = prompt("Nhap ten phim: ") || ""
            let genre = prompt("chọn loại: Action Movie, Comedy Movie, Animation Movie") || ""
            let ticketPrice = parseFloat(prompt("Nhap gia ve: ") || "")
            let isShowing = confirm("Phim co dang chieu khong?") || false
            let cinema2 = new Cinema();
            // let movie = cinema2.addMovie()
            // alert(`Phim da duoc them: ${movie.title} - ${movie.genre} - ${movie.ticketPrice} - ${movie.isShowing}`)

            break
        case 3: 

            break
        case 4: 
            let movieId = parseInt(prompt("Nhap id phim ngung chieu: ") || "")
            let cinema4 = new Cinema()
            cinema4.cancelMovie(movieId)
            break
        case 5: 
            let cinema5 = new Cinema()
            cinema5.listShowingMovies()
            break
        case 6: 

            break
        case 7: 
            break
        case 8: 
            break
        case 9: 
            break
        case 10: 
            let movieSpecId = parseInt(prompt("Nhap id phim can xem uu dai: ") || "")
            let cinema10 = new Cinema()
            cinema10.getMovieSpecialOffers(movieSpecId)
            break
        case 11: 
            console.log("Thoat chuong trinh.")
            break
        default: 
            console.log("Lua chon thu lai.")
            break
    }
} while (choice !== 11)