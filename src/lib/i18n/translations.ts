export type Locale = 'en' | 'vi';

export const translations = {
	en: {
		// Nav
		nav: {
			apply: 'Apply',
			waitlist: 'Waitlist',
			questions: 'Questions',
			brand: 'The Invitation Asia'
		},

		// Loading screen
		loading: {
			line1: 'By invitation only.',
			line2: 'Asia, 2026.',
			line3: 'Are you on the list?'
		},

		// Hero
		hero: {
			headline: 'The room everyone wishes they were invited into.',
			subline: 'Da Nang. 2026.',
			cta: 'Request Consideration',
			scroll: 'Scroll'
		},

		// About
		about: {
			eyebrow: 'A simple belief',
			pullquote: 'The right room can change the trajectory of a life.',
			p1: 'Across Asia, there are extraordinary individuals building quietly. Founders creating meaningful companies. Creatives shaping culture. Investors seeking depth. Operators building ecosystems. Globally-minded people searching for conversations that feel increasingly rare.',
			p2: 'Most events optimize for scale. We optimize for resonance. Every gathering is intentionally curated to create an atmosphere that feels elegant, emotionally intelligent, and naturally magnetic.',
			p3: 'The Invitation Asia exists somewhere between a cultural salon, a private dinner, a modern members club, and a cinematic social experience. Not everyone is meant for the room. And that is precisely the point.'
		},

		// Who this is for
		whoFor: {
			eyebrow: 'Who this is for',
			headline: 'For the people the room needs.',
			intro: 'This may be for you if you are someone who values depth over performance, presence over polish, and conversation over networking.',
			items: [
				'A founder building something meaningful',
				'A creative with taste and substance',
				'An investor seeking exceptional people',
				'An operator connecting industries and ideas',
				'A culturally curious individual who values depth over performance',
				'Someone who understands that energy matters as much as achievement'
			],
			cta: 'Curated intentionally. Not publicly.'
		},

		// Who this is not for
		whoNotFor: {
			eyebrow: 'Who this is not for',
			headline: 'Some rooms are not built for performance.',
			items: [
				'Transactional networking',
				'Self-promotion',
				'Influencer culture',
				'Loud luxury',
				'Performative status'
			],
			footnote: 'The room matters. So does the energy within it.'
		},

		// Stat strip
		stats: {
			guests: 'guests',
			nights: 'nights',
			room: 'room'
		},

		// What to expect
		whatToExpect: {
			eyebrow: 'What to expect',
			headline: 'One night in Da Nang.',
			lines: ['Intimate dinners. Long conversations.', 'Light programming. No phones in the room.']
		},

		// Application CTA
		cta: {
			eyebrow: 'A first gathering',
			headline: 'Curated intentionally. Not publicly.',
			body: 'Attendance is intentionally limited. Every application is reviewed carefully to create balanced room chemistry across industries, backgrounds, perspectives, and personalities. Presence matters. Curiosity matters. Conversation matters.',
			apply: 'Request Consideration',
			waitlist: 'Join the Waitlist',
			faq: 'Read frequent questions'
		},

		// Partners
		partners: {
			eyebrow: 'Presented with',
			headline: 'The people behind the room.',
			body: 'The Invitation Asia is made possible through the support of a small number of carefully chosen partners. Each shares our belief that the quality of a room is shaped by those who create the conditions for it.'
		},

		// Footer
		footer: {
			subline: 'Da Nang. 2026.',
			copyright: (year: number) => `© ${year} The Invitation Asia.`
		},

		// Apply page
		apply: {
			pageTitle: 'Request Consideration, The Invitation Asia',
			pageDescription: 'Apply to The Invitation Asia. Attendance is intentionally limited. Every application is reviewed carefully.',
			eyebrow: 'Request Consideration',
			title: 'Apply',
			titleEm: 'Apply',
			intro: 'Attendance is intentionally limited. Every application is reviewed carefully to create balanced room chemistry across industries, backgrounds, perspectives, and personalities. Selection is not based solely on titles or achievements. Presence matters. Curiosity matters. Conversation matters.',
			stepTitle: 'First,',
			stepTitleRest: 'a little about you.',
			emailQuestion: 'Where can we reach you?',
			emailPlaceholder: 'hello@example.com',
			answerPlaceholder: 'Take your time.',
			back: 'Back',
			continue: 'Continue',
			submit: 'Submit application',
			submitting: 'Submitting',
			errorEmail: 'Please enter a valid email so we can reach you.',
			errorIncomplete: 'A few answers are missing. Please scroll back and complete them.',
			errorServer: 'Something went wrong on our end. Please try again in a moment.',
			successEyebrow: 'Received',
			successHeadlineEm: 'We have received',
			successHeadlineRest: 'your application.',
			successBody: 'Applications are reviewed on a rolling basis. Due to limited capacity, not all applicants will receive invitations. Selected guests will receive a personal confirmation message with additional event details.',
			returnHome: 'Return home',
			fields: {
				fullName: 'Full name',
				preferredName: 'Preferred name',
				dob: 'Date of birth',
				city: 'What city are you based in right now?',
				contact: 'WhatsApp or Zalo',
				company: 'Company or Organization',
				role: 'Position / Role',
				website: 'Website or Portfolio',
				linkedin: 'LinkedIn',
				facebook: 'Facebook',
				instagram: 'Instagram',
				referrer: 'Who referred you? (optional)'
			},
			placeholders: {
				city: 'Da Nang, Vietnam',
				contact: '+84 912 345 678',
				website: 'https://',
				linkedin: 'linkedin.com/in/you',
				facebook: 'facebook.com/you',
				instagram: '@yourhandle'
			},
			questions: [
				'What are you currently building, exploring, or becoming?',
				'What idea, question, or topic has been occupying your mind recently?',
				'What do you value in the rooms you choose to enter?',
				'What kind of conversations energize you most?',
				'What type of people do you naturally connect well with?',
				'What makes someone unforgettable to you?',
				'How do you hope people feel after meeting you?',
				'What draws you to The Invitation Asia?',
				'Tell us something about yourself that cannot be understood through your resume or social media.',
				'Is there anything else we should know, or do you have questions for us?'
			]
		},

		// FAQ page
		faq: {
			pageTitle: 'Questions, The Invitation Asia',
			pageDescription: 'Answers to common questions about The Invitation Asia. Who attends, how selection works, where and when, and what attendance involves.',
			eyebrow: 'Questions',
			titleEm: 'Frequent',
			titleRest: 'questions.',
			footnote: 'For anything else, write to us at',
			items: [
				{
					q: 'Is this a public event?',
					a: 'No. The Invitation Asia operates through a curated application and invitation system. Attendance is intentionally selective to preserve intimacy, chemistry, and experience quality.'
				},
				{
					q: 'How are guests selected?',
					a: 'Guests are selected based on a combination of alignment, energy, curiosity, professional background, social intelligence, and overall room balance. We intentionally curate across industries and perspectives.'
				},
				{
					q: 'Is there a ticket price?',
					a: 'Certain gatherings may require a contribution depending on venue, experience format, or collaboration partners. Selected guests will receive full details privately.'
				},
				{
					q: 'Can I nominate someone?',
					a: 'Yes. Thoughtful referrals are welcome. Exceptional people often know exceptional people.'
				},
				{
					q: 'What is the dress code?',
					a: "Elegant. Understated. Intentional. We encourage guests to dress in a way that feels refined, effortless, and aligned with the evening's atmosphere."
				},
				{
					q: 'Can I bring a guest?',
					a: 'Attendance is individually curated. If you would like someone to be considered, please submit their information separately for review.'
				},
				{
					q: 'Will photography be present?',
					a: 'Yes, selectively. Our visual documentation prioritises atmosphere, architecture, movement, and emotional realism rather than intrusive coverage.'
				},
				{
					q: 'Is this networking?',
					a: 'Not in the traditional sense. The Invitation Asia is designed around meaningful social environments where connection happens naturally. The room is the program.'
				}
			]
		}
	},

	vi: {
		// Nav
		nav: {
			apply: 'Ứng tuyển',
			waitlist: 'Danh sách chờ',
			questions: 'Câu hỏi',
			brand: 'The Invitation Asia'
		},

		// Loading screen
		loading: {
			line1: 'Chỉ dành cho người được mời.',
			line2: 'Châu Á, 2026.',
			line3: 'Bạn có trong danh sách không?'
		},

		// Hero
		hero: {
			headline: 'Căn phòng mà ai cũng ao ước được mời vào.',
			subline: 'Đà Nẵng. 2026.',
			cta: 'Yêu cầu xem xét',
			scroll: 'Cuộn xuống'
		},

		// About
		about: {
			eyebrow: 'Một niềm tin đơn giản',
			pullquote: 'Đúng căn phòng có thể thay đổi quỹ đạo của một cuộc đời.',
			p1: 'Khắp châu Á, có những cá nhân phi thường đang lặng lẽ xây dựng. Những nhà sáng lập tạo ra các công ty có ý nghĩa. Những người sáng tạo định hình văn hóa. Những nhà đầu tư tìm kiếm chiều sâu. Những người vận hành xây dựng hệ sinh thái. Những người có tư duy toàn cầu đang tìm kiếm những cuộc trò chuyện ngày càng hiếm.',
			p2: 'Hầu hết các sự kiện tối ưu hóa theo quy mô. Chúng tôi tối ưu hóa theo sự cộng hưởng. Mỗi buổi tụ họp được tuyển chọn có chủ đích để tạo ra một bầu không khí thanh lịch, tinh tế về cảm xúc và tự nhiên thu hút.',
			p3: 'The Invitation Asia tồn tại ở đâu đó giữa một salon văn hóa, một bữa tối riêng tư, một câu lạc bộ thành viên hiện đại và một trải nghiệm xã hội điện ảnh. Không phải ai cũng được sinh ra cho căn phòng này. Và đó chính xác là điểm mấu chốt.'
		},

		// Who this is for
		whoFor: {
			eyebrow: 'Dành cho ai',
			headline: 'Dành cho những người mà căn phòng cần.',
			intro: 'Điều này có thể dành cho bạn nếu bạn là người coi trọng chiều sâu hơn màn trình diễn, sự hiện diện hơn vẻ ngoài, và trò chuyện hơn kết nối.',
			items: [
				'Một nhà sáng lập đang xây dựng điều gì đó có ý nghĩa',
				'Một người sáng tạo có gu và chiều sâu',
				'Một nhà đầu tư tìm kiếm những người xuất sắc',
				'Một người vận hành kết nối các ngành và ý tưởng',
				'Một cá nhân tò mò về văn hóa và coi trọng chiều sâu hơn màn trình diễn',
				'Người hiểu rằng năng lượng quan trọng không kém gì thành tích'
			],
			cta: 'Tuyển chọn có chủ đích. Không công khai.'
		},

		// Who this is not for
		whoNotFor: {
			eyebrow: 'Không dành cho ai',
			headline: 'Một số căn phòng không được xây dựng cho màn trình diễn.',
			items: [
				'Kết nối giao dịch',
				'Tự quảng cáo',
				'Văn hóa người ảnh hưởng',
				'Xa xỉ ồn ào',
				'Địa vị phô trương'
			],
			footnote: 'Căn phòng quan trọng. Năng lượng bên trong nó cũng vậy.'
		},

		// Stat strip
		stats: {
			guests: 'khách',
			nights: 'đêm',
			room: 'phòng'
		},

		// What to expect
		whatToExpect: {
			eyebrow: 'Những gì sẽ diễn ra',
			headline: 'Một đêm tại Đà Nẵng.',
			lines: ['Những bữa tối thân mật. Những cuộc trò chuyện dài.', 'Chương trình nhẹ nhàng. Không điện thoại trong phòng.']
		},

		// Application CTA
		cta: {
			eyebrow: 'Buổi tụ họp đầu tiên',
			headline: 'Tuyển chọn có chủ đích. Không công khai.',
			body: 'Số lượng tham dự có chủ đích giới hạn. Mỗi đơn đăng ký được xem xét cẩn thận để tạo ra sự cân bằng trong phòng giữa các ngành, nền tảng, quan điểm và cá tính. Sự hiện diện quan trọng. Sự tò mò quan trọng. Cuộc trò chuyện quan trọng.',
			apply: 'Yêu cầu xem xét',
			waitlist: 'Tham gia danh sách chờ',
			faq: 'Đọc câu hỏi thường gặp'
		},

		// Partners
		partners: {
			eyebrow: 'Được trình bày cùng',
			headline: 'Những người đứng sau căn phòng.',
			body: 'The Invitation Asia được thực hiện nhờ sự hỗ trợ của một số đối tác được lựa chọn cẩn thận. Mỗi người đều chia sẻ niềm tin của chúng tôi rằng chất lượng của một căn phòng được định hình bởi những người tạo ra điều kiện cho nó.'
		},

		// Footer
		footer: {
			subline: 'Đà Nẵng. 2026.',
			copyright: (year: number) => `© ${year} The Invitation Asia.`
		},

		// Apply page
		apply: {
			pageTitle: 'Yêu cầu xem xét, The Invitation Asia',
			pageDescription: 'Đăng ký tham dự The Invitation Asia. Số lượng tham dự có chủ đích giới hạn. Mỗi đơn đăng ký được xem xét cẩn thận.',
			eyebrow: 'Yêu cầu xem xét',
			title: 'Đăng ký',
			titleEm: 'Đăng ký',
			intro: 'Số lượng tham dự có chủ đích giới hạn. Mỗi đơn đăng ký được xem xét cẩn thận để tạo ra sự cân bằng trong phòng giữa các ngành, nền tảng, quan điểm và cá tính. Việc lựa chọn không chỉ dựa trên danh hiệu hay thành tích. Sự hiện diện quan trọng. Sự tò mò quan trọng. Cuộc trò chuyện quan trọng.',
			stepTitle: 'Trước tiên,',
			stepTitleRest: 'một chút về bạn.',
			emailQuestion: 'Chúng tôi có thể liên hệ với bạn ở đâu?',
			emailPlaceholder: 'hello@example.com',
			answerPlaceholder: 'Hãy từ từ suy nghĩ.',
			back: 'Quay lại',
			continue: 'Tiếp tục',
			submit: 'Gửi đơn đăng ký',
			submitting: 'Đang gửi',
			errorEmail: 'Vui lòng nhập email hợp lệ để chúng tôi có thể liên hệ với bạn.',
			errorIncomplete: 'Một số câu trả lời còn thiếu. Vui lòng cuộn lại và hoàn thành chúng.',
			errorServer: 'Đã xảy ra lỗi từ phía chúng tôi. Vui lòng thử lại sau.',
			successEyebrow: 'Đã nhận',
			successHeadlineEm: 'Chúng tôi đã nhận được',
			successHeadlineRest: 'đơn đăng ký của bạn.',
			successBody: 'Các đơn đăng ký được xem xét liên tục. Do số lượng có hạn, không phải tất cả người đăng ký đều nhận được lời mời. Những khách được chọn sẽ nhận được tin nhắn xác nhận cá nhân cùng thông tin chi tiết về sự kiện.',
			returnHome: 'Trở về trang chủ',
			fields: {
				fullName: 'Họ và tên',
				preferredName: 'Tên ưa thích',
				dob: 'Ngày sinh',
				city: 'Bạn đang sống ở thành phố nào?',
				contact: 'WhatsApp hoặc Zalo',
				company: 'Công ty hoặc Tổ chức',
				role: 'Chức vụ / Vai trò',
				website: 'Trang web hoặc Portfolio',
				linkedin: 'LinkedIn',
				facebook: 'Facebook',
				instagram: 'Instagram',
				referrer: 'Ai đã giới thiệu bạn? (tùy chọn)'
			},
			placeholders: {
				city: 'Đà Nẵng, Việt Nam',
				contact: '+84 912 345 678',
				website: 'https://',
				linkedin: 'linkedin.com/in/ban',
				facebook: 'facebook.com/ban',
				instagram: '@tênhandle'
			},
			questions: [
				'Bạn đang xây dựng, khám phá hoặc trở thành điều gì hiện tại?',
				'Ý tưởng, câu hỏi hoặc chủ đề nào đang chiếm lĩnh tâm trí bạn gần đây?',
				'Bạn coi trọng điều gì trong những căn phòng bạn chọn để bước vào?',
				'Những cuộc trò chuyện nào mang lại cho bạn nhiều năng lượng nhất?',
				'Bạn thường kết nối tốt với những người như thế nào?',
				'Điều gì khiến ai đó trở nên khó quên đối với bạn?',
				'Bạn mong muốn mọi người cảm thấy thế nào sau khi gặp bạn?',
				'Điều gì thu hút bạn đến với The Invitation Asia?',
				'Hãy kể cho chúng tôi nghe điều gì đó về bạn mà không thể hiểu qua CV hoặc mạng xã hội của bạn.',
				'Có điều gì khác chúng tôi nên biết, hoặc bạn có câu hỏi gì không?'
			]
		},

		// FAQ page
		faq: {
			pageTitle: 'Câu hỏi, The Invitation Asia',
			pageDescription: 'Giải đáp các câu hỏi thường gặp về The Invitation Asia. Ai tham dự, cách tuyển chọn, địa điểm và thời gian, và những gì việc tham dự liên quan.',
			eyebrow: 'Câu hỏi',
			titleEm: 'Câu hỏi',
			titleRest: 'thường gặp.',
			footnote: 'Với bất kỳ điều gì khác, hãy viết cho chúng tôi tại',
			items: [
				{
					q: 'Đây có phải là sự kiện công khai không?',
					a: 'Không. The Invitation Asia hoạt động thông qua hệ thống đơn đăng ký và lời mời được tuyển chọn. Việc tham dự có chủ đích chọn lọc để bảo tồn sự thân mật, hóa học và chất lượng trải nghiệm.'
				},
				{
					q: 'Khách được chọn như thế nào?',
					a: 'Khách được chọn dựa trên sự kết hợp của sự đồng điệu, năng lượng, sự tò mò, nền tảng chuyên môn, trí tuệ xã hội và sự cân bằng tổng thể của căn phòng. Chúng tôi có chủ đích tuyển chọn đa ngành và đa quan điểm.'
				},
				{
					q: 'Có giá vé không?',
					a: 'Một số buổi tụ họp có thể yêu cầu đóng góp tùy thuộc vào địa điểm, hình thức trải nghiệm hoặc đối tác hợp tác. Khách được chọn sẽ nhận được thông tin đầy đủ một cách riêng tư.'
				},
				{
					q: 'Tôi có thể đề cử ai đó không?',
					a: 'Có. Những lời giới thiệu chu đáo được hoan nghênh. Những người xuất sắc thường quen biết những người xuất sắc.'
				},
				{
					q: 'Quy định trang phục là gì?',
					a: 'Thanh lịch. Tinh tế. Có chủ đích. Chúng tôi khuyến khích khách ăn mặc theo cách cảm thấy tinh tế, duyên dáng và phù hợp với bầu không khí của buổi tối.'
				},
				{
					q: 'Tôi có thể mang theo khách không?',
					a: 'Việc tham dự được tuyển chọn riêng lẻ. Nếu bạn muốn ai đó được xem xét, vui lòng gửi thông tin của họ riêng để xem xét.'
				},
				{
					q: 'Sẽ có nhiếp ảnh không?',
					a: 'Có, có chọn lọc. Tài liệu hình ảnh của chúng tôi ưu tiên bầu không khí, kiến trúc, chuyển động và chủ nghĩa hiện thực cảm xúc hơn là phạm vi phủ sóng xâm phạm.'
				},
				{
					q: 'Đây có phải là hoạt động kết nối không?',
					a: 'Không theo nghĩa truyền thống. The Invitation Asia được thiết kế xung quanh những môi trường xã hội có ý nghĩa nơi kết nối xảy ra một cách tự nhiên. Căn phòng chính là chương trình.'
				}
			]
		}
	}
} as const;

export type Translations = typeof translations.en;
