// Luận giải tiếng Việt cho trang Lập bản đồ sao. Nội dung tự viết, tránh khẳng định định mệnh.
(function(root){
const LG={sign:{},house:{}};
LG.sign.Sun=[
"Mặt Trời Bạch Dương cho bạn nguồn năng lượng khởi đầu mạnh mẽ: thích đi trước, làm ngay, ít ngồi chờ. Bạn thường tỏa sáng nhất khi có thử thách mới để chinh phục. Điều cần rèn là kiên nhẫn đi đến cuối việc thay vì chỉ hăng hái lúc đầu.",
"Mặt Trời Kim Ngưu tìm thấy bản thân qua sự ổn định và những giá trị chạm được: công sức bỏ ra, tiền bạc, cái đẹp, sự thoải mái. Bạn bền bỉ, đáng tin và làm chậm mà chắc. Mặt trái là dễ cố chấp, ngại thay đổi ngay cả khi thay đổi có lợi.",
"Mặt Trời Song Tử sống bằng sự tò mò: thích học, thích hỏi, thích kết nối người và ý tưởng. Bạn nhanh nhạy, linh hoạt và thường có nhiều mối quan tâm cùng lúc. Thử thách là tập trung đủ lâu vào một hướng để đào sâu.",
"Mặt Trời Cự Giải lấy gia đình, nguồn cội và cảm giác thuộc về làm trung tâm. Bạn giàu trực giác, biết chăm sóc và nhớ lâu. Khi thấy không an toàn, bạn dễ thu mình vào vỏ; học cách nói ra nhu cầu giúp bạn mạnh mẽ hơn.",
"Mặt Trời Sư Tử muốn sống trọn vẹn và được ghi nhận vì chính mình. Bạn ấm áp, hào phóng, có khiếu sáng tạo và dẫn dắt. Bạn cần sân khấu riêng; bài học là giữ lòng tự trọng mà không phụ thuộc vào lời khen của người khác.",
"Mặt Trời Xử Nữ thể hiện bản thân qua việc làm tốt, làm đúng và giúp ích. Bạn tinh ý, thực tế và giỏi cải thiện quy trình. Hãy để ý xu hướng tự phê bình quá mức; đủ tốt nhiều khi đã là tốt.",
"Mặt Trời Thiên Bình tìm bản thân qua các mối quan hệ, sự công bằng và cái đẹp. Bạn khéo léo, biết nhìn hai phía và giỏi tạo hòa khí. Thử thách là dám ra quyết định và nói điều mình muốn, kể cả khi người khác không thích.",
"Mặt Trời Bọ Cạp sống sâu và mãnh liệt, không thích hời hợt. Bạn có khả năng nhìn thấu, tập trung cao và vượt qua khủng hoảng để tái sinh. Mặt trái là dễ giữ bí mật, nghi ngờ hoặc khó buông bỏ những gì làm mình tổn thương.",
"Mặt Trời Nhân Mã cần ý nghĩa, tự do và chân trời rộng. Bạn lạc quan, thẳng thắn, thích học hỏi, đi xa và khám phá triết lý sống. Điều cần chú ý là hứa nhiều hơn làm được hoặc nói thẳng đến mức vô tình làm người khác buồn.",
"Mặt Trời Ma Kết tìm thấy giá trị bản thân qua mục tiêu dài hạn và thành quả thật. Bạn kỷ luật, có trách nhiệm và chịu được việc khó. Bạn thường chín muồi theo thời gian; nhớ chừa chỗ cho nghỉ ngơi và niềm vui, không chỉ có công việc.",
"Mặt Trời Bảo Bình muốn là chính mình, khác biệt và hướng về tương lai. Bạn có tư duy độc lập, quan tâm đến cộng đồng và ý tưởng mới. Đôi khi bạn tách mình khỏi cảm xúc để giữ khoảng cách; mở lòng hơn giúp các kết nối bền chặt hơn.",
"Mặt Trời Song Ngư nhạy cảm, giàu tưởng tượng và dễ đồng cảm. Bạn thường có năng khiếu nghệ thuật, chữa lành hoặc tâm linh. Ranh giới là bài học lớn: biết nơi mình kết thúc và người khác bắt đầu giúp bạn không bị cuốn theo cảm xúc của mọi người."];
LG.sign.Moon=[
"Mặt Trăng Bạch Dương phản ứng cảm xúc nhanh và thẳng: buồn vui hiện rõ, giận đến nhanh và cũng qua nhanh. Bạn thấy an toàn khi được chủ động và tự quyết. Hành động, vận động thể chất là cách bạn giải tỏa tốt nhất.",
"Mặt Trăng Kim Ngưu cần sự ổn định, thói quen quen thuộc và những tiện nghi giản dị như bữa ăn ngon, giấc ngủ đủ. Cảm xúc của bạn thường vững vàng, ít thất thường. Khi bị xáo trộn đột ngột, bạn cần thời gian để thích nghi.",
"Mặt Trăng Song Tử xử lý cảm xúc bằng cách nói ra, viết ra hoặc tìm hiểu cho rõ. Bạn cần được trò chuyện và kích thích trí óc để thấy dễ chịu. Đôi khi bạn phân tích cảm xúc thay vì để mình cảm nhận nó.",
"Mặt Trăng Cự Giải ở đúng cung chủ quản của mình: cảm xúc sâu, giàu lòng chăm sóc và gắn bó với gia đình. Bạn cần một tổ ấm an toàn để nạp lại năng lượng. Tâm trạng có thể lên xuống theo môi trường xung quanh.",
"Mặt Trăng Sư Tử cần được yêu thương, ghi nhận và thể hiện cảm xúc một cách ấm áp. Bạn hào phóng với người thân và thích làm họ vui. Khi bị phớt lờ, bạn dễ tổn thương hơn người khác nghĩ.",
"Mặt Trăng Xử Nữ tìm sự an toàn qua trật tự, kế hoạch và việc có ích để làm. Bạn thể hiện tình cảm bằng hành động chăm sóc thiết thực. Lo âu thường đến từ việc muốn mọi thứ phải chuẩn; nới lỏng một chút thường nhẹ lòng hơn.",
"Mặt Trăng Thiên Bình cần sự hài hòa và các mối quan hệ dễ chịu để thấy bình yên. Bạn nhạy với không khí xung quanh và ngại xung đột. Học cách thừa nhận cảm xúc khó chịu của chính mình giúp bạn cân bằng thật sự.",
"Mặt Trăng Bọ Cạp cảm nhận rất sâu và giữ cảm xúc kín đáo. Bạn cần sự tin cậy tuyệt đối trước khi mở lòng. Khi bị phản bội, bạn khó quên; khi được tin tưởng, bạn trung thành và che chở hết mình.",
"Mặt Trăng Nhân Mã cần không gian, tự do và một điều gì đó để hướng tới. Bạn lạc quan, mau vượt qua nỗi buồn bằng cách tìm ý nghĩa hoặc đi đâu đó. Đôi khi bạn né tránh cảm xúc nặng nề bằng cách hướng ra ngoài.",
"Mặt Trăng Ma Kết giữ cảm xúc có kiểm soát, ít khi bộc lộ khi đang yếu lòng. Bạn thấy an toàn khi tự lo được cho mình và có kế hoạch rõ ràng. Cho phép bản thân được dựa vào người khác là bài học quan trọng.",
"Mặt Trăng Bảo Bình cần độc lập và không gian riêng trong cảm xúc. Bạn thân thiện, cởi mở với nhiều kiểu người nhưng thường giữ một khoảng cách nhất định. Bạn thoải mái nhất khi được là chính mình mà không bị gò bó.",
"Mặt Trăng Song Ngư giàu cảm xúc, trực giác mạnh và dễ thấm tâm trạng của người khác. Bạn cần thời gian một mình, âm nhạc, nghệ thuật hoặc thiên nhiên để làm sạch năng lượng. Bạn dễ thương người, nên cần ranh giới để không bị kiệt sức."];
LG.sign.Mercury=[
"Sao Thủy Bạch Dương suy nghĩ nhanh, nói thẳng và quyết nhanh. Bạn giỏi khởi xướng ý tưởng và tranh luận. Hãy để ý việc kết luận vội hoặc ngắt lời người khác.",
"Sao Thủy Kim Ngưu suy nghĩ chậm rãi, thực tế và chắc chắn. Bạn học tốt khi được làm trực tiếp, và một khi đã hiểu thì nhớ rất lâu. Thay đổi quan điểm có thể mất thời gian.",
"Sao Thủy Song Tử nhanh nhạy, hoạt ngôn và tò mò về mọi thứ. Bạn học nhanh, giỏi ngôn ngữ và kết nối thông tin. Thử thách là đi sâu thay vì chỉ lướt qua nhiều thứ.",
"Sao Thủy Cự Giải suy nghĩ qua lăng kính cảm xúc và ký ức. Bạn có trí nhớ tốt, hiểu người khác bằng trực giác. Khi bị chỉ trích, bạn dễ cảm thấy bị tổn thương cá nhân.",
"Sao Thủy Sư Tử nói chuyện có sức thuyết phục, giàu biểu cảm và tự tin. Bạn giỏi kể chuyện, trình bày và truyền cảm hứng. Hãy chú ý lắng nghe khi người khác có quan điểm khác.",
"Sao Thủy Xử Nữ ở cung mạnh: tư duy phân tích, chính xác và chú trọng chi tiết. Bạn giỏi sắp xếp, biên tập và giải quyết vấn đề thực tế. Đôi khi bạn lo nghĩ quá nhiều về những điều nhỏ.",
"Sao Thủy Thiên Bình suy nghĩ cân nhắc, nhìn nhiều phía và diễn đạt khéo léo. Bạn giỏi đàm phán và hòa giải. Ra quyết định có thể lâu vì muốn mọi lựa chọn đều công bằng.",
"Sao Thủy Bọ Cạp suy nghĩ sâu, thích đào tận gốc và nhìn thấu điều ẩn sau lời nói. Bạn giỏi nghiên cứu, điều tra và giữ bí mật. Lời nói của bạn có thể sắc bén khi bị khiêu khích.",
"Sao Thủy Nhân Mã nghĩ lớn, thích triết lý và bức tranh toàn cảnh. Bạn nói thẳng, hài hước và ham học. Chi tiết nhỏ có thể bị bỏ sót vì bạn đã nghĩ đến bước tiếp theo.",
"Sao Thủy Ma Kết suy nghĩ có cấu trúc, thực tế và hướng mục tiêu. Bạn lập kế hoạch tốt và nói ít nhưng chắc. Đôi khi bạn quá nghiêm túc hoặc bi quan khi đánh giá vấn đề.",
"Sao Thủy Bảo Bình có tư duy độc lập, khác lối mòn và thích ý tưởng mới. Bạn giỏi khoa học, công nghệ hoặc những hệ thống trừu tượng. Bạn có thể giữ quan điểm rất kiên định một khi đã tin.",
"Sao Thủy Song Ngư suy nghĩ bằng hình ảnh, cảm nhận và trực giác. Bạn giàu tưởng tượng, hợp với thơ ca, âm nhạc và nghệ thuật. Logic khô khan và giấy tờ chi tiết có thể khiến bạn mệt."];
LG.sign.Venus=[
"Sao Kim Bạch Dương yêu nhanh, chủ động và thích theo đuổi. Bạn bị thu hút bởi sự mới mẻ và thử thách. Hãy để ý việc mất hứng khi mối quan hệ đã quá dễ dàng.",
"Sao Kim Kim Ngưu ở cung chủ quản: bạn yêu bền bỉ, chung thủy và trân trọng sự gần gũi bằng giác quan. Bạn có gu thẩm mỹ tốt và biết tận hưởng. Tính chiếm hữu là điều cần cân bằng.",
"Sao Kim Song Tử cần trò chuyện và sự hợp nhau về trí óc trong tình cảm. Bạn vui vẻ, duyên dáng và thích sự đa dạng. Bạn có thể ngại những cam kết quá nặng nề lúc đầu.",
"Sao Kim Cự Giải yêu bằng sự chăm sóc, gắn bó và cảm giác như ở nhà. Bạn cần được an toàn về cảm xúc mới dám mở lòng. Bạn dễ tổn thương nhưng cũng rất tận tụy.",
"Sao Kim Sư Tử yêu nồng nhiệt, hào phóng và thích được ngưỡng mộ. Bạn thích những cử chỉ lãng mạn và sự trung thành. Khi không được trân trọng, bạn dễ cảm thấy bị tổn thương tự ái.",
"Sao Kim Xử Nữ thể hiện tình cảm qua việc làm cụ thể: giúp đỡ, quan tâm từng chi tiết. Bạn chọn lựa kỹ và đánh giá cao sự chân thành. Hãy cẩn thận để không quá khắt khe với người mình yêu.",
"Sao Kim Thiên Bình ở cung chủ quản: bạn duyên dáng, coi trọng sự hài hòa và công bằng trong quan hệ. Bạn có khiếu thẩm mỹ và ngoại giao. Bạn có thể nhân nhượng quá nhiều để giữ hòa khí.",
"Sao Kim Bọ Cạp yêu sâu sắc, mãnh liệt và muốn gắn bó trọn vẹn. Bạn cần sự tin tưởng và thân mật thật sự. Ghen tuông hoặc nhu cầu kiểm soát có thể xuất hiện khi thấy bất an.",
"Sao Kim Nhân Mã yêu tự do, thích phiêu lưu và cùng nhau khám phá. Bạn thu hút bởi người có tầm nhìn, văn hóa khác hoặc khiếu hài hước. Bạn cần không gian riêng ngay cả khi đã gắn bó.",
"Sao Kim Ma Kết yêu nghiêm túc, thận trọng và hướng về lâu dài. Bạn thể hiện tình cảm qua sự cam kết và trách nhiệm. Bạn có thể chậm mở lòng nhưng rất bền.",
"Sao Kim Bảo Bình cần tình bạn trong tình yêu và sự tôn trọng tự do cá nhân. Bạn bị thu hút bởi người độc đáo, khác thường. Bạn có thể tỏ ra xa cách dù trong lòng rất quan tâm.",
"Sao Kim Song Ngư ở cung vượng: bạn yêu lãng mạn, bao dung và giàu lòng trắc ẩn. Bạn có khiếu nghệ thuật và âm nhạc. Hãy cẩn thận lý tưởng hóa người khác rồi thất vọng."];
LG.sign.Mars=[
"Sao Hỏa Bạch Dương ở cung chủ quản: năng lượng dồi dào, dám nghĩ dám làm và cạnh tranh tốt. Bạn hành động nhanh và thẳng. Nóng nảy là điều cần làm chủ.",
"Sao Hỏa Kim Ngưu hành động chậm nhưng bền, khó lay chuyển. Bạn làm việc kiên trì và theo đuổi mục tiêu cụ thể. Khi bị ép quá, bạn có thể bùng nổ sau thời gian dài nhẫn nhịn.",
"Sao Hỏa Song Tử dồn năng lượng vào lời nói, ý tưởng và nhiều việc cùng lúc. Bạn tranh luận giỏi và phản ứng nhanh. Năng lượng dễ bị phân tán nếu thiếu ưu tiên rõ.",
"Sao Hỏa Cự Giải hành động theo cảm xúc và để bảo vệ người thân. Bạn có thể vòng vo thay vì đối đầu trực tiếp. Khi cảm thấy an toàn, bạn rất kiên cường.",
"Sao Hỏa Sư Tử hành động với lòng tự hào, nhiệt huyết và sự tự tin. Bạn thích dẫn dắt và làm điều gì đó nổi bật. Tự ái có thể khiến bạn phản ứng mạnh khi bị coi thường.",
"Sao Hỏa Xử Nữ dồn năng lượng vào công việc tỉ mỉ và hiệu quả. Bạn làm việc chăm chỉ, có phương pháp. Căng thẳng thường biểu hiện qua lo lắng hoặc chỉ trích.",
"Sao Hỏa Thiên Bình hành động thông qua hợp tác và đàm phán. Bạn đấu tranh cho sự công bằng nhưng ngại xung đột trực tiếp. Bạn có thể do dự khi phải chọn phe.",
"Sao Hỏa Bọ Cạp có sức mạnh ý chí lớn, tập trung và kiên định. Bạn theo đuổi điều mình muốn một cách âm thầm nhưng quyết liệt. Khi bị tổn thương, bạn khó tha thứ.",
"Sao Hỏa Nhân Mã hành động vì lý tưởng, thích phiêu lưu và vận động. Bạn nhiệt tình, thẳng thắn và lạc quan. Bạn có thể bắt đầu nhiều việc nhưng dễ bỏ dở khi hết hứng.",
"Sao Hỏa Ma Kết ở cung vượng: tham vọng, kỷ luật và bền bỉ. Bạn biết dùng năng lượng có chiến lược để đạt mục tiêu dài hạn. Hãy chú ý không để công việc lấn hết đời sống.",
"Sao Hỏa Bảo Bình hành động độc lập, theo cách riêng và vì những ý tưởng lớn. Bạn thích đổi mới và phản đối sự áp đặt. Bạn có thể bướng bỉnh khi bị ép buộc.",
"Sao Hỏa Song Ngư hành động theo cảm hứng và trực giác. Bạn mềm mỏng, giàu lòng trắc ẩn và tránh đối đầu. Năng lượng dễ lên xuống, nên cần một mục đích có ý nghĩa để giữ động lực."];
LG.sign.Jupiter=[
"Sao Mộc Bạch Dương gặp nhiều cơ hội qua sự chủ động và can đảm. Bạn phát triển khi dám đi trước, mở đường. Hãy cẩn thận với sự liều lĩnh vì quá tự tin.",
"Sao Mộc Kim Ngưu mở rộng qua sự kiên nhẫn, tích lũy và những giá trị bền vững. Bạn thường có duyên với tài chính và tận hưởng. Chú ý không hưởng thụ quá đà.",
"Sao Mộc Song Tử phát triển qua học hỏi, trao đổi và mạng lưới quan hệ. Bạn có nhiều ý tưởng và cơ hội nhỏ. Thử thách là chọn lọc thay vì ôm đồm.",
"Sao Mộc Cự Giải ở cung vượng: phúc phần đến từ gia đình, sự chăm sóc và lòng tốt. Bạn rộng lượng và biết nuôi dưỡng người khác. Tổ ấm thường là nơi cơ hội tìm tới bạn.",
"Sao Mộc Sư Tử mở rộng qua sự sáng tạo, tự tin và lòng hào phóng. Bạn có sức hút và khả năng truyền cảm hứng. Cẩn thận phô trương hoặc tự cao.",
"Sao Mộc Xử Nữ phát triển qua công việc chăm chỉ, phục vụ và cải thiện từng chút. Bạn tìm ý nghĩa trong những việc thiết thực. Đừng để sự cầu toàn làm chậm bước tiến.",
"Sao Mộc Thiên Bình gặp nhiều cơ hội qua hợp tác, quan hệ và sự công bằng. Bạn phát triển nhờ người khác và biết tạo hòa khí. Đối tác tốt thường mở ra cơ hội lớn.",
"Sao Mộc Bọ Cạp phát triển qua chiều sâu, nghiên cứu và khả năng vượt khủng hoảng. Bạn có thể giỏi về tài chính chung, tâm lý học hoặc những điều ẩn giấu. Sức mạnh nội tâm là tài sản lớn.",
"Sao Mộc Nhân Mã ở cung chủ quản: lạc quan, ham học, yêu tự do và triết lý. Bạn thường gặp cơ hội qua du lịch, giáo dục và niềm tin. Hãy giữ chân trên mặt đất khi hứa hẹn.",
"Sao Mộc Ma Kết phát triển chậm mà chắc, qua kỷ luật và trách nhiệm. Bạn thận trọng với cơ hội nhưng xây được thành quả bền. Sự thành công thường đến muộn hơn nhưng vững hơn.",
"Sao Mộc Bảo Bình mở rộng qua ý tưởng mới, cộng đồng và tinh thần nhân văn. Bạn có tầm nhìn xa và thích giúp đỡ tập thể. Bạn phát triển khi được tự do sáng tạo.",
"Sao Mộc Song Ngư ở cung chủ quản cổ điển: lòng trắc ẩn, trực giác và đời sống tinh thần phong phú. Bạn có duyên với nghệ thuật, chữa lành và tâm linh. Hãy giữ ranh giới khi giúp người."];
LG.sign.Saturn=[
"Sao Thổ Bạch Dương dạy bạn kiên nhẫn với chính sự hấp tấp của mình. Bạn có thể từng thấy mình phải tự lập sớm. Theo thời gian, bạn học được cách dẫn dắt có kỷ luật.",
"Sao Thổ Kim Ngưu đặt bài học vào tiền bạc, giá trị và sự an toàn vật chất. Bạn có thể lo lắng về thiếu thốn, nhưng cũng giỏi tích lũy bền vững. Học cách tin vào giá trị bản thân là chìa khóa.",
"Sao Thổ Song Tử mang bài học về giao tiếp và học tập. Bạn có thể từng ngại nói hoặc sợ mình không đủ giỏi. Dần dần, bạn trở thành người suy nghĩ cẩn trọng và có chiều sâu.",
"Sao Thổ Cự Giải mang bài học về gia đình và cảm xúc. Bạn có thể từng thấy thiếu ấm áp hoặc phải gánh vác sớm. Tự xây dựng nơi an toàn cho mình là hành trình trưởng thành.",
"Sao Thổ Sư Tử mang bài học về sự tự tin và thể hiện bản thân. Bạn có thể sợ bị đánh giá khi đứng trước đám đông. Khi vượt qua, bạn có sự tự tin vững chắc, không cần phô trương.",
"Sao Thổ Xử Nữ đặt kỷ luật vào công việc, sức khỏe và sự chính xác. Bạn làm việc nghiêm túc, tỉ mỉ. Cẩn thận lo âu và đòi hỏi bản thân quá mức.",
"Sao Thổ Thiên Bình ở cung vượng: bạn coi trọng cam kết, công bằng và trách nhiệm trong quan hệ. Các mối quan hệ nghiêm túc giúp bạn trưởng thành. Bạn có khiếu về luật lệ và cân bằng.",
"Sao Thổ Bọ Cạp mang bài học về kiểm soát, lòng tin và sự buông bỏ. Bạn có sức chịu đựng lớn trong khủng hoảng. Học cách chia sẻ quyền lực và cảm xúc giúp bạn nhẹ nhõm hơn.",
"Sao Thổ Nhân Mã mang bài học về niềm tin và ý nghĩa sống. Bạn có thể nghi ngờ các hệ tư tưởng có sẵn và tự xây triết lý riêng. Bạn trở thành người thầy đáng tin khi trải nghiệm đủ.",
"Sao Thổ Ma Kết ở cung chủ quản: kỷ luật, tham vọng và sự kiên trì vững vàng. Bạn được rèn luyện để xây dựng những thứ lâu dài. Hãy cho phép bản thân nghỉ ngơi.",
"Sao Thổ Bảo Bình ở cung chủ quản cổ điển: bạn cân bằng giữa cái mới và cấu trúc. Bạn có tầm nhìn xa và khả năng tổ chức cộng đồng. Bạn có thể cảm thấy lạc lõng trong đám đông lúc trẻ.",
"Sao Thổ Song Ngư mang bài học về ranh giới, đức tin và lòng trắc ẩn. Bạn có thể thấy nỗi sợ mơ hồ, khó gọi tên. Đưa trực giác vào khuôn khổ cụ thể giúp bạn vững vàng."];
LG.sign.Uranus=[
"Sao Thiên Vương Bạch Dương (thế hệ) mang tinh thần tiên phong, dám phá vỡ cái cũ. Trong lá số riêng, nó cho thấy bạn đổi mới bằng hành động trực tiếp.",
"Sao Thiên Vương Kim Ngưu (thế hệ) làm thay đổi cách nhìn về tiền bạc, tài nguyên và giá trị. Với bạn, đổi mới thường đi qua những thứ thực tế và bền vững.",
"Sao Thiên Vương Song Tử (thế hệ) đổi mới cách giao tiếp và tiếp nhận thông tin. Bạn có tư duy nhanh, thích ý tưởng mới lạ.",
"Sao Thiên Vương Cự Giải (thế hệ) làm thay đổi khái niệm gia đình và tổ ấm. Bạn có thể cần một kiểu tổ ấm khác truyền thống.",
"Sao Thiên Vương Sư Tử (thế hệ) đổi mới cách thể hiện bản thân và sáng tạo. Bạn muốn khẳng định cá tính theo cách độc đáo.",
"Sao Thiên Vương Xử Nữ (thế hệ) đổi mới cách làm việc, sức khỏe và kỹ thuật. Bạn hứng thú với phương pháp mới, công cụ mới.",
"Sao Thiên Vương Thiên Bình (thế hệ) làm thay đổi quan niệm về quan hệ và hôn nhân. Bạn cần tự do và bình đẳng trong quan hệ.",
"Sao Thiên Vương Bọ Cạp (thế hệ) mang biến đổi sâu về quyền lực, tình dục và những điều cấm kỵ. Bạn có trực giác mạnh về những điều ẩn giấu.",
"Sao Thiên Vương Nhân Mã (thế hệ) đổi mới niềm tin, giáo dục và cách nhìn thế giới. Bạn thích tự do tư tưởng và trải nghiệm khác biệt.",
"Sao Thiên Vương Ma Kết (thế hệ) làm thay đổi các cấu trúc xã hội và cách làm việc. Bạn muốn cải tổ hệ thống từ bên trong.",
"Sao Thiên Vương Bảo Bình (thế hệ, cung chủ quản) mang tinh thần công nghệ, cộng đồng và nhân văn. Bạn có tư duy đi trước thời đại.",
"Sao Thiên Vương Song Ngư (thế hệ) đổi mới qua nghệ thuật, tâm linh và trí tưởng tượng. Bạn có trực giác cảm nhận được xu hướng chung."];
LG.sign.Neptune=[
"Sao Hải Vương Bạch Dương (thế hệ) mang lý tưởng về sự dũng cảm và khởi đầu mới. Bạn mơ về những hành động tiên phong.",
"Sao Hải Vương Kim Ngưu (thế hệ) lý tưởng hóa cái đẹp, thiên nhiên và sự bình yên vật chất.",
"Sao Hải Vương Song Tử (thế hệ) mang trí tưởng tượng vào ngôn từ và giao tiếp. Ranh giới giữa thật và tưởng có thể mờ.",
"Sao Hải Vương Cự Giải (thế hệ) lý tưởng hóa gia đình, quê hương và cội nguồn.",
"Sao Hải Vương Sư Tử (thế hệ) lý tưởng hóa sự sáng tạo, nghệ thuật biểu diễn và tình yêu lãng mạn.",
"Sao Hải Vương Xử Nữ (thế hệ) mang lý tưởng về sự phục vụ và chữa lành. Có thể làm mờ ranh giới giữa hy sinh và tận tụy.",
"Sao Hải Vương Thiên Bình (thế hệ) lý tưởng hóa tình yêu, hòa bình và quan hệ đôi lứa.",
"Sao Hải Vương Bọ Cạp (thế hệ) đi sâu vào tâm linh, tâm lý và những điều huyền bí.",
"Sao Hải Vương Nhân Mã (thế hệ) lý tưởng hóa tự do, tôn giáo và những chuyến đi tìm ý nghĩa.",
"Sao Hải Vương Ma Kết (thế hệ) làm tan rã và lý tưởng hóa lại các cấu trúc, thể chế. Bạn mơ về một hệ thống tốt đẹp hơn.",
"Sao Hải Vương Bảo Bình (thế hệ) lý tưởng hóa cộng đồng, công nghệ và tình bạn toàn cầu.",
"Sao Hải Vương Song Ngư (thế hệ, cung chủ quản) mang độ nhạy cảm tâm linh, nghệ thuật và lòng trắc ẩn rất cao."];
LG.sign.Pluto=[
"Sao Diêm Vương Bạch Dương (thế hệ) mang sức mạnh biến đổi qua ý chí cá nhân và sự dũng cảm.",
"Sao Diêm Vương Kim Ngưu (thế hệ) biến đổi quan niệm về tài sản, giá trị và tài nguyên.",
"Sao Diêm Vương Song Tử (thế hệ) biến đổi cách giao tiếp, thông tin và tư duy.",
"Sao Diêm Vương Cự Giải (thế hệ) mang biến đổi sâu về gia đình, quê hương và an toàn cảm xúc.",
"Sao Diêm Vương Sư Tử (thế hệ) biến đổi qua cái tôi, sự sáng tạo và khao khát được công nhận.",
"Sao Diêm Vương Xử Nữ (thế hệ) biến đổi công việc, sức khỏe và cách phục vụ. Thế hệ này thường chú trọng hiệu quả và sự hoàn thiện.",
"Sao Diêm Vương Thiên Bình (thế hệ) biến đổi quan niệm về quan hệ, hôn nhân và công bằng.",
"Sao Diêm Vương Bọ Cạp (thế hệ, cung chủ quản) mang cường độ cảm xúc cao, sự quan tâm đến những điều sâu kín và khả năng tái sinh.",
"Sao Diêm Vương Nhân Mã (thế hệ) biến đổi niềm tin, tôn giáo và cách nhìn thế giới toàn cầu.",
"Sao Diêm Vương Ma Kết (thế hệ) biến đổi các cấu trúc quyền lực, chính phủ và doanh nghiệp.",
"Sao Diêm Vương Bảo Bình (thế hệ) biến đổi cộng đồng, công nghệ và quyền lực tập thể.",
"Sao Diêm Vương Song Ngư (thế hệ) biến đổi đời sống tâm linh, nghệ thuật và sự kết nối vô hình."];
LG.sign.Chiron=[
"Chiron Bạch Dương: vết thương thường liên quan đến quyền được tồn tại và khẳng định bản thân. Khi chữa lành, bạn giúp người khác tìm lại lòng can đảm.",
"Chiron Kim Ngưu: vết thương về giá trị bản thân, cơ thể hoặc an toàn vật chất. Bạn có thể giúp người khác cảm thấy mình đủ đầy.",
"Chiron Song Tử: vết thương về việc được lắng nghe, học tập hoặc diễn đạt. Bạn có khả năng giúp người khác nói ra điều khó nói.",
"Chiron Cự Giải: vết thương liên quan đến gia đình, sự chăm sóc hoặc cảm giác thuộc về. Bạn có thể là nơi an toàn cho người khác.",
"Chiron Sư Tử: vết thương về sự tự tin, được nhìn thấy và được yêu vì chính mình. Bạn giúp người khác dám tỏa sáng.",
"Chiron Xử Nữ: vết thương về sự hoàn hảo, sức khỏe hoặc cảm giác chưa đủ tốt. Bạn có năng khiếu chữa lành qua sự tận tụy thực tế.",
"Chiron Thiên Bình: vết thương trong các mối quan hệ, sự công bằng hoặc bị bỏ rơi. Bạn có thể giúp người khác xây dựng quan hệ lành mạnh.",
"Chiron Bọ Cạp: vết thương sâu về lòng tin, mất mát hoặc quyền lực. Bạn có khả năng đồng hành cùng người khác trong khủng hoảng.",
"Chiron Nhân Mã: vết thương về niềm tin, ý nghĩa sống hoặc giáo dục. Bạn có thể trở thành người thầy truyền cảm hứng.",
"Chiron Ma Kết: vết thương về thành công, quyền uy hoặc trách nhiệm quá sớm. Bạn giúp người khác xây dựng nền tảng vững vàng.",
"Chiron Bảo Bình: vết thương về cảm giác lạc loài, khác biệt. Bạn giúp người khác chấp nhận sự độc đáo của mình.",
"Chiron Song Ngư: vết thương về ranh giới, sự hy sinh hoặc mất phương hướng. Bạn có lòng trắc ẩn và khả năng chữa lành tinh thần."];
LG.sign.Node=[
"La Hầu Bạch Dương (Kế Đô Thiên Bình): bạn được mời học cách tự quyết, đứng về phía mình và hành động độc lập, thay vì luôn chiều theo người khác để giữ hòa khí.",
"La Hầu Kim Ngưu (Kế Đô Bọ Cạp): hướng phát triển là sự bình yên, giản dị và tự tạo giá trị cho mình, thay vì cuốn vào khủng hoảng hay phụ thuộc vào nguồn lực của người khác.",
"La Hầu Song Tử (Kế Đô Nhân Mã): bạn được mời lắng nghe, đặt câu hỏi và học từ những điều gần gũi, thay vì tin chắc mình đã biết hết câu trả lời.",
"La Hầu Cự Giải (Kế Đô Ma Kết): hướng phát triển là cho phép mình cảm nhận, chăm sóc và vun đắp tổ ấm, không chỉ dồn sức cho thành tích và địa vị.",
"La Hầu Sư Tử (Kế Đô Bảo Bình): bạn được mời bước ra ánh sáng, thể hiện cá tính và sáng tạo bằng trái tim, thay vì hòa lẫn vào tập thể.",
"La Hầu Xử Nữ (Kế Đô Song Ngư): hướng phát triển là đưa ước mơ vào việc làm cụ thể, có kế hoạch và chăm sóc bản thân, thay vì trôi theo cảm xúc.",
"La Hầu Thiên Bình (Kế Đô Bạch Dương): bạn được mời học sự hợp tác, lắng nghe và cân bằng, thay vì chỉ dựa vào sức mình.",
"La Hầu Bọ Cạp (Kế Đô Kim Ngưu): hướng phát triển là dám thay đổi, chia sẻ sâu sắc và buông bỏ những gì đã cũ, thay vì bám vào sự an toàn quen thuộc.",
"La Hầu Nhân Mã (Kế Đô Song Tử): bạn được mời tìm ý nghĩa lớn hơn, tin vào trực giác và mở rộng tầm nhìn, thay vì sa vào chi tiết và thông tin vụn vặt.",
"La Hầu Ma Kết (Kế Đô Cự Giải): hướng phát triển là trưởng thành, nhận trách nhiệm và xây dựng vai trò của mình ngoài xã hội, thay vì ở mãi trong vùng an toàn.",
"La Hầu Bảo Bình (Kế Đô Sư Tử): bạn được mời góp sức cho cộng đồng, sống vì ý tưởng chung, thay vì cần được chú ý và tán thưởng.",
"La Hầu Song Ngư (Kế Đô Xử Nữ): hướng phát triển là tin vào dòng chảy, buông bớt kiểm soát và nuôi dưỡng đời sống tinh thần, thay vì cố làm mọi thứ hoàn hảo."];
LG.sign.Lilith=[
"Lilith Bạch Dương: phần bị dồn nén là sự giận dữ và quyền được đặt mình lên trước. Khi bạn chấp nhận nó, đó là sức mạnh dám tự quyết.",
"Lilith Kim Ngưu: phần hoang dã nằm ở ham muốn hưởng thụ, giác quan và sở hữu. Bạn có thể thấy tội lỗi khi muốn nhiều hơn; học cách tận hưởng không áy náy.",
"Lilith Song Tử: những lời bị cấm nói, những câu hỏi khó. Bạn có khả năng nói ra sự thật mà người khác né tránh.",
"Lilith Cự Giải: những nhu cầu cảm xúc bị chối bỏ hoặc vai trò chăm sóc gây ngột ngạt. Chấp nhận mình cũng cần được chăm sóc là bước chữa lành.",
"Lilith Sư Tử: khao khát được nhìn thấy và được ngưỡng mộ mà bạn có thể đã kìm lại. Khi dám tỏa sáng, bạn rất cuốn hút.",
"Lilith Xử Nữ: sự nổi loạn chống lại khuôn mẫu hoàn hảo, quan hệ phức tạp với cơ thể hoặc công việc. Bạn tìm ra cách sống theo chuẩn mực riêng.",
"Lilith Thiên Bình: sự từ chối thỏa hiệp vì người khác, những bất công trong quan hệ. Bạn đòi hỏi sự bình đẳng thật sự.",
"Lilith Bọ Cạp: cường độ cảm xúc, tình dục và quyền lực bị xã hội coi là cấm kỵ. Đây là nguồn sức mạnh biến đổi lớn khi bạn ôm nhận nó.",
"Lilith Nhân Mã: sự nổi loạn với giáo điều và niềm tin áp đặt. Bạn cần tự do tư tưởng và tìm sự thật theo cách riêng.",
"Lilith Ma Kết: sự kháng cự với quyền uy và luật lệ cứng nhắc, hoặc tham vọng bị kìm nén. Bạn có thể tự tạo ra luật chơi của mình.",
"Lilith Bảo Bình: sự khác biệt quá mức, cảm giác bị tập thể loại trừ. Chính sự lập dị đó là món quà của bạn.",
"Lilith Song Ngư: trực giác, tâm linh và sự nhạy cảm bị coi nhẹ. Bạn có khả năng đi vào những tầng sâu mà người khác sợ hãi."];
LG.sign.ASC=[
"Cung Mọc Bạch Dương: bạn thường xuất hiện nhanh nhẹn, thẳng thắn, năng động. Người khác thấy bạn dám làm và có khí chất tiên phong. Bạn tiếp cận cuộc sống như một cuộc phiêu lưu.",
"Cung Mọc Kim Ngưu: bạn toát ra vẻ điềm tĩnh, dễ chịu và đáng tin. Bạn tiếp cận thế giới một cách từ tốn, thực tế. Ấn tượng đầu tiên thường là sự vững vàng.",
"Cung Mọc Song Tử: bạn trông lanh lợi, hoạt bát và hay hỏi. Bạn tiếp cận cuộc sống bằng sự tò mò và giao tiếp. Người khác thấy bạn trẻ trung, dễ bắt chuyện.",
"Cung Mọc Cự Giải: bạn tạo cảm giác ân cần, mềm mỏng và gần gũi. Bạn thận trọng với người lạ, mở lòng dần dần. Người khác thường tìm đến bạn để được lắng nghe.",
"Cung Mọc Sư Tử: bạn có phong thái nổi bật, ấm áp và tự tin. Bạn bước vào đâu cũng dễ được chú ý. Bạn tiếp cận cuộc sống với sự hào hứng và lòng tự trọng.",
"Cung Mọc Xử Nữ: bạn trông gọn gàng, khiêm tốn và chu đáo. Bạn quan sát kỹ trước khi hành động. Người khác thấy bạn đáng tin cậy và có năng lực.",
"Cung Mọc Thiên Bình: bạn có vẻ ngoài duyên dáng, lịch sự và hòa nhã. Bạn tiếp cận cuộc sống qua các mối quan hệ. Người khác thấy bạn dễ mến và công bằng.",
"Cung Mọc Bọ Cạp: bạn toát ra sự bí ẩn, sâu sắc và cuốn hút. Bạn quan sát nhiều, bộc lộ ít. Người khác có thể thấy bạn khó đoán nhưng đầy sức mạnh.",
"Cung Mọc Nhân Mã: bạn có vẻ cởi mở, vui tính và lạc quan. Bạn tiếp cận cuộc sống như một hành trình học hỏi. Người khác thấy bạn thẳng thắn, dễ gần.",
"Cung Mọc Ma Kết: bạn trông nghiêm túc, chững chạc và có trách nhiệm. Bạn tiếp cận cuộc sống với sự thận trọng và mục tiêu. Bạn thường trông trẻ hơn khi lớn tuổi hơn.",
"Cung Mọc Bảo Bình: bạn có vẻ khác biệt, thân thiện nhưng giữ khoảng cách. Bạn tiếp cận cuộc sống theo cách riêng, không theo khuôn mẫu. Người khác thấy bạn độc đáo.",
"Cung Mọc Song Ngư: bạn có vẻ mơ màng, dịu dàng và dễ đồng cảm. Bạn tiếp cận cuộc sống bằng cảm nhận. Người khác thấy bạn dễ thương nhưng đôi khi khó nắm bắt."];
LG.sign.MC=[
"MC Bạch Dương: bạn hướng tới sự nghiệp cho phép tự chủ, cạnh tranh và tiên phong. Bạn muốn được biết đến như người dám làm.",
"MC Kim Ngưu: bạn hướng tới sự nghiệp ổn định, tạo ra giá trị cụ thể, có thể liên quan đến tài chính, nghệ thuật hoặc thiên nhiên.",
"MC Song Tử: bạn hợp với công việc liên quan đến giao tiếp, viết lách, truyền thông, giảng dạy hoặc thương mại. Bạn thích sự đa dạng.",
"MC Cự Giải: bạn hướng tới công việc chăm sóc, nuôi dưỡng, liên quan đến gia đình, nhà cửa, ẩm thực hoặc cộng đồng.",
"MC Sư Tử: bạn muốn được công nhận, có vai trò lãnh đạo hoặc sáng tạo, có thể trong nghệ thuật, giải trí hoặc quản lý.",
"MC Xử Nữ: bạn hợp với công việc đòi hỏi chính xác, phân tích, phục vụ hoặc chăm sóc sức khỏe.",
"MC Thiên Bình: bạn hướng tới công việc liên quan đến thẩm mỹ, luật pháp, ngoại giao hoặc hợp tác.",
"MC Bọ Cạp: bạn hợp với công việc có chiều sâu như nghiên cứu, tâm lý, tài chính hoặc điều tra. Bạn muốn tạo ảnh hưởng thật sự.",
"MC Nhân Mã: bạn hướng tới sự nghiệp liên quan đến giáo dục, xuất bản, du lịch, luật hoặc triết học.",
"MC Ma Kết: bạn có tham vọng rõ ràng, muốn xây dựng vị trí vững chắc, thường hợp với quản lý hoặc tổ chức lớn.",
"MC Bảo Bình: bạn hướng tới công việc đổi mới, công nghệ, khoa học hoặc vì cộng đồng.",
"MC Song Ngư: bạn hợp với công việc sáng tạo, nghệ thuật, chữa lành hoặc giúp đỡ người khác."];
// Cụm từ phẩm chất cung, nhà (dùng để ghép cho Kế Đô, Part of Fortune)
LG.signQ=["sự chủ động và can đảm","sự ổn định và tận hưởng","sự tò mò và linh hoạt","sự chăm sóc và gắn bó","sự sáng tạo và tự tin","sự tỉ mỉ và hữu ích","sự hài hòa và hợp tác","chiều sâu và sự biến đổi","sự lạc quan và khám phá","kỷ luật và mục tiêu dài hạn","sự độc lập và đổi mới","trực giác và lòng trắc ẩn"];
LG.houseD=["bản thân, cơ thể và cách bạn bắt đầu mọi việc","tiền bạc, tài sản và giá trị bản thân","giao tiếp, học tập, anh chị em và môi trường gần","gia đình, nhà cửa và cội nguồn","sáng tạo, tình yêu, niềm vui và con cái","công việc hằng ngày, sức khỏe và thói quen","hôn nhân, đối tác và các quan hệ một với một","sự thân mật, tài chính chung và những biến đổi sâu","học vấn cao, du lịch xa và niềm tin","sự nghiệp, danh tiếng và vị trí xã hội","bạn bè, cộng đồng và ước mơ dài hạn","thế giới nội tâm, sự tĩnh lặng và những điều ẩn giấu"];
LG.vxH=["hình ảnh bạn đưa ra và những lần bạn dám tự mình bước tới", "tiền bạc, kỹ năng và chuyện biết giá trị của mình", "một cuộc trò chuyện, lớp học, chuyến đi gần hoặc anh chị em, hàng xóm", "gia đình, nhà cửa và những người gợi cho bạn cảm giác thân thuộc", "sáng tạo, vui chơi, chuyện yêu và trẻ nhỏ", "công việc hằng ngày, đồng nghiệp và việc chăm sóc sức khỏe", "người yêu, bạn đời, đối tác và các cam kết một với một", "những mối gắn bó sâu, chuyện tiền chung và giai đoạn phải buông điều cũ", "chuyến đi xa, việc học lên cao, người thầy hoặc một niềm tin mới", "công việc, sếp, người dẫn dắt và những lúc bạn được nhìn thấy", "bạn bè, hội nhóm và những mục tiêu chung", "những khoảng lặng, nơi yên tĩnh, việc chữa lành và giúp người"];
LG.houseName=["Nhà 1 (bản thân)","Nhà 2 (tài chính)","Nhà 3 (giao tiếp)","Nhà 4 (gia đình)","Nhà 5 (sáng tạo, tình yêu)","Nhà 6 (công việc, sức khỏe)","Nhà 7 (quan hệ, hôn nhân)","Nhà 8 (biến đổi, tài chính chung)","Nhà 9 (học vấn, niềm tin)","Nhà 10 (sự nghiệp)","Nhà 11 (bạn bè, cộng đồng)","Nhà 12 (nội tâm)"];
LG.house.Sun=[
"Mặt Trời nhà 1: bản ngã thể hiện rõ ra bên ngoài. Bạn có cá tính mạnh, dễ được chú ý và cần được là chính mình trong mọi việc.",
"Mặt Trời nhà 2: bạn tìm thấy bản thân qua việc tạo ra giá trị, kiếm tiền và xây dựng sự an toàn. Lòng tự trọng gắn với những gì bạn làm ra.",
"Mặt Trời nhà 3: trí óc, giao tiếp và học hỏi là nơi bạn tỏa sáng. Bạn có thể giỏi viết, dạy hoặc kết nối mọi người.",
"Mặt Trời nhà 4: gia đình và nguồn cội là trung tâm đời sống. Bạn có thể tỏa sáng muộn hơn, sau khi đã có nền tảng vững.",
"Mặt Trời nhà 5: bạn sống để sáng tạo, vui chơi và yêu. Nghệ thuật, con cái hoặc những niềm đam mê giúp bạn thấy mình sống trọn vẹn.",
"Mặt Trời nhà 6: bạn thể hiện bản thân qua công việc, sự tận tụy và giúp ích. Thói quen lành mạnh và sức khỏe có vai trò quan trọng.",
"Mặt Trời nhà 7: các mối quan hệ một với một giúp bạn hiểu chính mình. Bạn có khiếu hợp tác, nhưng cần giữ bản sắc riêng trong quan hệ.",
"Mặt Trời nhà 8: bạn bị thu hút bởi chiều sâu, những điều bí ẩn và sự biến đổi. Khủng hoảng thường là bước ngoặt giúp bạn trưởng thành.",
"Mặt Trời nhà 9: bạn tìm bản thân qua việc học, đi xa và triết lý sống. Bạn có thể trở thành người thầy hoặc người truyền cảm hứng.",
"Mặt Trời nhà 10: sự nghiệp và hình ảnh xã hội rất quan trọng. Bạn có tham vọng và mong muốn để lại dấu ấn.",
"Mặt Trời nhà 11: bạn tỏa sáng trong nhóm, cộng đồng và vì những mục tiêu chung. Bạn bè có ảnh hưởng lớn đến hành trình của bạn.",
"Mặt Trời nhà 12: bản ngã của bạn hướng vào bên trong. Bạn cần thời gian một mình và có thể làm tốt ở hậu trường, trong công việc chữa lành hoặc tâm linh."];
LG.house.Moon=[
"Mặt Trăng nhà 1: cảm xúc hiện rõ trên gương mặt. Bạn nhạy cảm, dễ đồng cảm và tâm trạng ảnh hưởng mạnh đến cách bạn hiện diện.",
"Mặt Trăng nhà 2: sự an toàn về tài chính và vật chất ảnh hưởng nhiều đến cảm xúc. Thu nhập có thể lên xuống, nhưng bạn có bản năng tích lũy.",
"Mặt Trăng nhà 3: bạn cần trò chuyện để xử lý cảm xúc. Mối quan hệ với anh chị em, hàng xóm thường gần gũi.",
"Mặt Trăng nhà 4: gia đình và tổ ấm là gốc rễ cảm xúc. Bạn cần một ngôi nhà thật sự là nơi trú ẩn.",
"Mặt Trăng nhà 5: bạn tìm niềm vui qua sáng tạo, vui chơi và tình yêu. Bạn có thể gắn bó cảm xúc mạnh với con cái.",
"Mặt Trăng nhà 6: cảm xúc gắn với công việc hằng ngày và sức khỏe. Thói quen ổn định giúp bạn cân bằng; căng thẳng có thể biểu hiện qua cơ thể.",
"Mặt Trăng nhà 7: bạn cần quan hệ gần gũi để thấy an toàn. Bạn dễ chăm sóc người bạn đời và nhạy với cảm xúc của họ.",
"Mặt Trăng nhà 8: cảm xúc sâu kín và mãnh liệt. Bạn cần sự thân mật thật sự và có thể trải qua những biến động cảm xúc lớn.",
"Mặt Trăng nhà 9: bạn tìm sự an ủi trong triết lý, học hỏi và những chuyến đi. Bạn có thể cảm thấy thuộc về nơi xa quê.",
"Mặt Trăng nhà 10: đời sống cảm xúc gắn với sự nghiệp và hình ảnh xã hội. Bạn có thể làm công việc chăm sóc công chúng.",
"Mặt Trăng nhà 11: bạn tìm cảm giác thuộc về trong nhóm bạn và cộng đồng. Bạn bè giống như gia đình thứ hai.",
"Mặt Trăng nhà 12: cảm xúc của bạn thường ẩn kín, ngay cả với chính mình. Thời gian tĩnh lặng, thiền định hoặc nghệ thuật giúp bạn hiểu mình hơn."];
LG.house.Mercury=[
"Sao Thủy nhà 1: bạn hoạt bát, nói nhiều và thể hiện mình qua lời nói. Bạn có vẻ thông minh, nhanh nhẹn.",
"Sao Thủy nhà 2: bạn suy nghĩ nhiều về tiền bạc và giá trị. Bạn có thể kiếm tiền bằng trí óc, lời nói hoặc chữ viết.",
"Sao Thủy nhà 3: giao tiếp là sở trường. Bạn học nhanh, thích đọc, viết và trò chuyện.",
"Sao Thủy nhà 4: bạn suy nghĩ nhiều về gia đình và quá khứ. Nhà có thể là nơi làm việc hoặc học tập.",
"Sao Thủy nhà 5: bạn có trí óc sáng tạo, thích trò chơi trí tuệ và kể chuyện. Bạn có thể giỏi dạy trẻ.",
"Sao Thủy nhà 6: bạn tỉ mỉ, giỏi phân tích và tổ chức công việc. Bạn quan tâm đến sức khỏe và có thể lo nghĩ nhiều.",
"Sao Thủy nhà 7: giao tiếp là trung tâm của các mối quan hệ. Bạn cần người bạn đời có thể trò chuyện cùng.",
"Sao Thủy nhà 8: bạn có tư duy điều tra, thích đi sâu vào bí ẩn, tâm lý và những chủ đề cấm kỵ.",
"Sao Thủy nhà 9: bạn yêu thích học thuật, ngoại ngữ, triết học và những chuyến đi để mở mang tầm nhìn.",
"Sao Thủy nhà 10: sự nghiệp liên quan đến giao tiếp, trí tuệ hoặc thương mại. Bạn được biết đến qua ý tưởng và lời nói.",
"Sao Thủy nhà 11: bạn thích trao đổi ý tưởng trong nhóm. Bạn bè thường là người cùng sở thích trí tuệ.",
"Sao Thủy nhà 12: suy nghĩ của bạn hướng vào nội tâm, giàu trực giác. Bạn có thể diễn đạt tốt hơn qua viết lách hơn là nói."];
LG.house.Venus=[
"Sao Kim nhà 1: bạn có duyên, dễ mến và chú trọng vẻ ngoài. Người khác thường thấy bạn dễ chịu.",
"Sao Kim nhà 2: bạn có khiếu kiếm tiền và yêu thích những thứ đẹp, chất lượng. Chi tiêu cho cái đẹp có thể nhiều.",
"Sao Kim nhà 3: bạn nói năng dễ nghe, có quan hệ tốt với anh chị em và hàng xóm. Bạn có thể giỏi viết hoặc thiết kế.",
"Sao Kim nhà 4: bạn yêu tổ ấm, thích trang trí nhà cửa. Gia đình là nguồn hạnh phúc.",
"Sao Kim nhà 5: tình yêu, nghệ thuật và niềm vui là sở trường. Bạn lãng mạn và có khiếu sáng tạo.",
"Sao Kim nhà 6: bạn thích môi trường làm việc hài hòa, quan hệ tốt với đồng nghiệp. Công việc có thể liên quan đến làm đẹp hoặc chăm sóc.",
"Sao Kim nhà 7: hôn nhân và quan hệ đối tác là nguồn hạnh phúc. Bạn thu hút những người dễ mến.",
"Sao Kim nhà 8: bạn tìm kiếm sự thân mật sâu sắc. Tài chính chung, thừa kế hoặc tiền từ người khác có xu hướng mở với bạn.",
"Sao Kim nhà 9: bạn yêu văn hóa nước ngoài, du lịch và học hỏi. Bạn có thể gặp tình yêu ở nơi xa.",
"Sao Kim nhà 10: bạn có hình ảnh xã hội dễ chịu. Sự nghiệp có thể liên quan đến nghệ thuật, thẩm mỹ hoặc ngoại giao.",
"Sao Kim nhà 11: bạn có nhiều bạn bè và được yêu mến trong nhóm. Tình bạn có thể phát triển thành tình yêu.",
"Sao Kim nhà 12: tình yêu của bạn kín đáo, có thể có những mối quan hệ bí mật hoặc tình yêu hy sinh. Bạn tìm thấy cái đẹp trong sự tĩnh lặng."];
LG.house.Mars=[
"Sao Hỏa nhà 1: bạn năng động, quyết đoán và mạnh mẽ. Bạn hành động trước rồi nghĩ sau, cần cẩn thận va chạm.",
"Sao Hỏa nhà 2: bạn nỗ lực kiếm tiền, có tinh thần kinh doanh. Chi tiêu có thể bốc đồng.",
"Sao Hỏa nhà 3: lời nói của bạn mạnh mẽ, giỏi tranh luận. Bạn có thể bất đồng với anh chị em hoặc đi lại nhiều.",
"Sao Hỏa nhà 4: năng lượng dồn vào gia đình, nhà cửa. Có thể có xung đột trong gia đình, hoặc bạn thích tự tay sửa sang nhà.",
"Sao Hỏa nhà 5: bạn đam mê, thích thể thao, cạnh tranh và theo đuổi tình yêu nhiệt tình.",
"Sao Hỏa nhà 6: bạn làm việc chăm chỉ, nhiều năng lượng. Cần chú ý căng thẳng, làm việc quá sức.",
"Sao Hỏa nhà 7: quan hệ có nhiều nhiệt huyết, đôi khi có xung đột. Bạn có thể bị thu hút bởi người mạnh mẽ.",
"Sao Hỏa nhà 8: bạn có ý chí mạnh mẽ trong khủng hoảng, ham muốn sâu sắc. Tài chính chung có thể là nơi tranh chấp.",
"Sao Hỏa nhà 9: bạn đấu tranh cho niềm tin, thích phiêu lưu và du lịch mạo hiểm.",
"Sao Hỏa nhà 10: tham vọng sự nghiệp lớn. Bạn muốn dẫn dắt và có thể thành công trong lĩnh vực cạnh tranh.",
"Sao Hỏa nhà 11: bạn năng động trong nhóm, có thể là người khởi xướng phong trào. Có thể có bất đồng với bạn bè.",
"Sao Hỏa nhà 12: năng lượng và sự tức giận dễ bị dồn nén. Bạn làm việc tốt ở hậu trường; cần tìm cách giải tỏa lành mạnh."];
LG.house.Jupiter=[
"Sao Mộc nhà 1: bạn lạc quan, hào phóng và có sức hút. Người khác thường thấy bạn cởi mở, dễ gần.",
"Sao Mộc nhà 2: bạn có xu hướng kiếm được và cũng tiêu nhiều. Giá trị bản thân được mở rộng.",
"Sao Mộc nhà 3: bạn ham học, giao tiếp rộng và hay gặp cơ hội trong các chuyến đi ngắn, học tập.",
"Sao Mộc nhà 4: gia đình là nguồn phúc. Bạn có thể có ngôi nhà rộng hoặc gia đình đông người.",
"Sao Mộc nhà 5: sáng tạo, tình yêu và con cái là vùng bạn dễ mở lòng. Bạn thích vui chơi và có khiếu nghệ thuật.",
"Sao Mộc nhà 6: công việc có xu hướng mở rộng, dễ có đồng nghiệp hỗ trợ. Hãy chú ý không quá dễ dãi với sức khỏe.",
"Sao Mộc nhà 7: các mối quan hệ, hôn nhân thường mở ra cơ hội. Đối tác thường rộng lượng.",
"Sao Mộc nhà 8: bạn có thể được lợi từ tài chính chung, thừa kế hoặc đầu tư. Bạn có xu hướng tìm được lối ra khi khủng hoảng.",
"Sao Mộc nhà 9 rất hợp vị trí: học vấn, du lịch, triết học thường mở ra cơ hội. Bạn có tầm nhìn rộng.",
"Sao Mộc nhà 10: sự nghiệp có xu hướng mở rộng, dễ được công nhận. Bạn có thể đạt vị trí cao.",
"Sao Mộc nhà 11: bạn có nhiều bạn bè và mạng lưới quan hệ hỗ trợ. Ước mơ thường có cơ hội thành hiện thực.",
"Sao Mộc nhà 12: bạn có sự bảo vệ vô hình, trực giác tốt. Giúp đỡ người khác hoặc đời sống tâm linh mang lại phúc lành."];
LG.house.Saturn=[
"Sao Thổ nhà 1: bạn nghiêm túc, có trách nhiệm từ sớm. Bạn có thể dè dặt, nhưng xây dựng sự tự tin vững vàng theo thời gian.",
"Sao Thổ nhà 2: bạn thận trọng với tiền bạc, có thể lo lắng về thiếu thốn. Tài chính ổn định dần nhờ kỷ luật.",
"Sao Thổ nhà 3: bạn suy nghĩ thận trọng, có thể từng gặp khó khăn trong học tập hoặc giao tiếp. Dần trở thành người có chiều sâu.",
"Sao Thổ nhà 4: gia đình có thể mang lại trách nhiệm hoặc cảm giác thiếu ấm áp. Bạn xây dựng tổ ấm vững chắc bằng nỗ lực.",
"Sao Thổ nhà 5: bạn có thể dè dặt trong tình yêu và thể hiện bản thân. Niềm vui đến chậm nhưng sâu sắc.",
"Sao Thổ nhà 6: bạn làm việc kỷ luật, có trách nhiệm cao. Cần chú ý sức khỏe mãn tính và căng thẳng.",
"Sao Thổ nhà 7: bạn nghiêm túc trong quan hệ, có thể kết hôn muộn hoặc với người lớn tuổi. Quan hệ bền nhờ cam kết.",
"Sao Thổ nhà 8: bạn thận trọng với sự thân mật và tài chính chung. Bạn có sức chịu đựng tốt trong khủng hoảng.",
"Sao Thổ nhà 9: bạn nghiêm túc với niềm tin và học vấn. Bạn có thể xây dựng triết lý sống riêng qua trải nghiệm.",
"Sao Thổ nhà 10: tham vọng sự nghiệp lớn, thành công thường đến muộn nhưng bền. Bạn có trách nhiệm với vị trí xã hội.",
"Sao Thổ nhà 11: bạn có ít bạn nhưng bạn thật. Bạn có thể đảm nhận vai trò tổ chức trong nhóm.",
"Sao Thổ nhà 12: bạn có những nỗi sợ ẩn giấu, cần thời gian một mình. Kỷ luật tâm linh hoặc thiền định giúp bạn vững vàng."];
LG.house.Uranus=[
"Sao Thiên Vương nhà 1: bạn khác biệt, độc lập và khó đoán. Bạn cần tự do để là chính mình và thường có phong cách riêng.",
"Sao Thiên Vương nhà 2: thu nhập có thể bất ngờ, lên xuống. Bạn có cách kiếm tiền khác thường, có thể qua công nghệ.",
"Sao Thiên Vương nhà 3: tư duy độc đáo, học theo cách riêng. Bạn có thể đột ngột thay đổi ý kiến hoặc môi trường sống gần.",
"Sao Thiên Vương nhà 4: gia đình có thể khác thường hoặc nhiều biến động. Bạn có thể chuyển nhà nhiều lần.",
"Sao Thiên Vương nhà 5: tình yêu và sáng tạo đến bất ngờ, khác lạ. Bạn thích tự do trong tình cảm.",
"Sao Thiên Vương nhà 6: bạn cần công việc linh hoạt, không gò bó. Bạn có thể giỏi công nghệ hoặc phương pháp mới.",
"Sao Thiên Vương nhà 7: quan hệ cần tự do và sự bất ngờ. Bạn có thể bị thu hút bởi người khác thường.",
"Sao Thiên Vương nhà 8: những biến đổi đột ngột về tài chính chung hoặc sự thân mật. Bạn có trực giác mạnh về điều ẩn giấu.",
"Sao Thiên Vương nhà 9: niềm tin độc đáo, thích tư tưởng tiến bộ. Những chuyến đi bất ngờ có thể thay đổi cuộc đời.",
"Sao Thiên Vương nhà 10: sự nghiệp khác thường, có thể thay đổi đột ngột. Bạn hợp với công việc đổi mới, công nghệ.",
"Sao Thiên Vương nhà 11: bạn có nhóm bạn đa dạng, khác lạ. Bạn có tầm nhìn cho tương lai và cộng đồng.",
"Sao Thiên Vương nhà 12: trực giác mạnh, những đột phá đến từ nội tâm. Bạn có thể có những ý tưởng thiên tài nhưng khó diễn đạt."];
LG.house.Neptune=[
"Sao Hải Vương nhà 1: bạn mơ màng, nhạy cảm và có sức hút khó tả. Người khác dễ nhìn thấy ở bạn điều họ muốn thấy.",
"Sao Hải Vương nhà 2: quan hệ với tiền bạc có thể mơ hồ. Bạn có thể kiếm tiền từ nghệ thuật, cần cẩn thận với lừa đảo.",
"Sao Hải Vương nhà 3: tư duy giàu tưởng tượng, hợp với thơ ca, sáng tác. Có thể khó tập trung vào chi tiết.",
"Sao Hải Vương nhà 4: gia đình có thể có điều bí ẩn hoặc lý tưởng hóa. Bạn mơ về một tổ ấm hoàn hảo.",
"Sao Hải Vương nhà 5: tình yêu lãng mạn, sáng tạo giàu cảm hứng. Cần tránh lý tưởng hóa người yêu.",
"Sao Hải Vương nhà 6: bạn muốn công việc có ý nghĩa, giúp đỡ người khác. Sức khỏe nhạy cảm, cần chú ý thuốc men.",
"Sao Hải Vương nhà 7: bạn lý tưởng hóa người bạn đời. Quan hệ có thể rất tinh thần, nhưng cần tỉnh táo.",
"Sao Hải Vương nhà 8: trực giác tâm linh mạnh, có thể có trải nghiệm huyền bí. Tài chính chung cần minh bạch.",
"Sao Hải Vương nhà 9: bạn tìm kiếm ý nghĩa tâm linh, bị thu hút bởi tôn giáo, triết học và những miền đất xa.",
"Sao Hải Vương nhà 10: sự nghiệp liên quan đến nghệ thuật, tâm linh hoặc giúp đỡ. Hướng đi có thể chưa rõ ràng trong một thời gian.",
"Sao Hải Vương nhà 11: bạn có lý tưởng về cộng đồng và tình bạn. Cần tỉnh táo khi chọn bạn.",
"Sao Hải Vương nhà 12: rất nhạy cảm, giàu trực giác tâm linh và lòng trắc ẩn. Bạn cần thời gian một mình để nạp lại năng lượng."];
LG.house.Pluto=[
"Sao Diêm Vương nhà 1: bạn có sức mạnh nội tâm và ảnh hưởng lớn đến người khác. Cuộc đời có thể có những lần lột xác.",
"Sao Diêm Vương nhà 2: bạn có thể trải qua biến động lớn về tài chính. Bạn có khả năng tái tạo nguồn lực.",
"Sao Diêm Vương nhà 3: tư duy sâu sắc, lời nói có sức nặng. Bạn có thể có quan hệ phức tạp với anh chị em.",
"Sao Diêm Vương nhà 4: gia đình có thể có biến cố hoặc ảnh hưởng sâu. Bạn có thể là người thay đổi cả dòng họ.",
"Sao Diêm Vương nhà 5: tình yêu và sáng tạo mãnh liệt. Bạn có thể trải qua những mối tình làm thay đổi bản thân.",
"Sao Diêm Vương nhà 6: bạn có khả năng biến đổi công việc và sức khỏe. Bạn có thể làm việc trong lĩnh vực chữa trị sâu.",
"Sao Diêm Vương nhà 7: quan hệ mãnh liệt, có thể có tranh chấp quyền lực. Các mối quan hệ làm bạn thay đổi sâu sắc.",
"Sao Diêm Vương nhà 8: bạn có sức mạnh biến đổi lớn, quan tâm đến tâm lý, tài chính và những điều bí ẩn.",
"Sao Diêm Vương nhà 9: niềm tin của bạn có thể thay đổi triệt để. Bạn tìm kiếm sự thật tận cùng.",
"Sao Diêm Vương nhà 10: bạn có tham vọng quyền lực và ảnh hưởng. Sự nghiệp có thể có những bước ngoặt lớn.",
"Sao Diêm Vương nhà 11: bạn có ảnh hưởng trong nhóm, có thể làm thay đổi cộng đồng. Tình bạn sâu sắc nhưng có thể phức tạp.",
"Sao Diêm Vương nhà 12: sức mạnh ẩn giấu, trực giác sâu. Bạn có thể đối diện với nỗi sợ thầm kín để chữa lành."];
LG.house.Chiron=[
"Chiron nhà 1: vết thương liên quan đến bản thân, ngoại hình hoặc sự tự tin. Bạn chữa lành bằng cách chấp nhận chính mình.",
"Chiron nhà 2: vết thương về giá trị bản thân hoặc tiền bạc. Bạn học cách thấy mình đủ đầy.",
"Chiron nhà 3: vết thương trong giao tiếp, học tập hoặc với anh chị em. Bạn có thể giúp người khác diễn đạt.",
"Chiron nhà 4: vết thương từ gia đình hoặc tuổi thơ. Bạn có thể tạo nơi an toàn cho người khác.",
"Chiron nhà 5: vết thương về sự sáng tạo, niềm vui hoặc con cái. Bạn học cách vui chơi lại như trẻ nhỏ.",
"Chiron nhà 6: vết thương liên quan đến sức khỏe hoặc công việc. Bạn có thể có năng khiếu chữa lành.",
"Chiron nhà 7: vết thương trong quan hệ đôi lứa. Bạn hiểu sâu nỗi đau của người khác trong tình cảm.",
"Chiron nhà 8: vết thương về sự thân mật, mất mát hoặc lòng tin. Bạn có thể đồng hành cùng người khác qua khủng hoảng.",
"Chiron nhà 9: vết thương về niềm tin hoặc học vấn. Bạn có thể trở thành người thầy chữa lành.",
"Chiron nhà 10: vết thương về sự nghiệp hoặc hình ảnh xã hội. Bạn có thể làm nghề chữa lành, tư vấn.",
"Chiron nhà 11: vết thương về cảm giác thuộc về nhóm. Bạn giúp tạo ra cộng đồng bao dung.",
"Chiron nhà 12: vết thương ẩn giấu, khó gọi tên. Bạn có trực giác chữa lành tâm linh mạnh."];
LG.house.Node=[
"La Hầu nhà 1 (Kế Đô nhà 7): bạn được mời tập trung vào bản thân, tự lập và tự quyết, thay vì sống vì người khác.",
"La Hầu nhà 2 (Kế Đô nhà 8): hướng phát triển là tự tạo giá trị và tài chính riêng, thay vì dựa vào nguồn lực của người khác.",
"La Hầu nhà 3 (Kế Đô nhà 9): bạn được mời học hỏi, giao tiếp và quan tâm đến những điều gần gũi, thay vì chỉ theo đuổi lý tưởng xa vời.",
"La Hầu nhà 4 (Kế Đô nhà 10): hướng phát triển là gia đình và đời sống nội tâm, cân bằng với tham vọng sự nghiệp.",
"La Hầu nhà 5 (Kế Đô nhà 11): bạn được mời sáng tạo, vui chơi và sống bằng trái tim, thay vì chỉ hòa vào đám đông.",
"La Hầu nhà 6 (Kế Đô nhà 12): hướng phát triển là công việc cụ thể, thói quen lành mạnh, thay vì thu mình vào thế giới riêng.",
"La Hầu nhà 7 (Kế Đô nhà 1): bạn được mời học sự hợp tác và cam kết, thay vì chỉ lo cho bản thân.",
"La Hầu nhà 8 (Kế Đô nhà 2): hướng phát triển là chia sẻ, thân mật và dám biến đổi, thay vì giữ chặt những gì mình có.",
"La Hầu nhà 9 (Kế Đô nhà 3): bạn được mời tìm ý nghĩa lớn hơn, học sâu và đi xa, thay vì sa vào chi tiết.",
"La Hầu nhà 10 (Kế Đô nhà 4): hướng phát triển là bước ra xã hội, nhận trách nhiệm và xây dựng sự nghiệp.",
"La Hầu nhà 11 (Kế Đô nhà 5): bạn được mời góp sức cho cộng đồng và mục tiêu chung, thay vì chỉ tìm sự chú ý cá nhân.",
"La Hầu nhà 12 (Kế Đô nhà 6): hướng phát triển là buông bỏ, tin vào dòng chảy và nuôi dưỡng tâm linh, thay vì bận rộn quá mức."];
LG.house.Lilith=[
"Lilith nhà 1: bạn có sức hút mạnh và một phần cá tính khó thuần phục. Bạn học cách là chính mình mà không xin phép.",
"Lilith nhà 2: quan hệ phức tạp với tiền bạc, giá trị bản thân hoặc cơ thể. Bạn tìm cách tự định nghĩa giá trị.",
"Lilith nhà 3: những điều không được phép nói trong gia đình hoặc trường học. Bạn có giọng nói sắc bén.",
"Lilith nhà 4: có thể có cảm giác chưa được nuôi dưỡng đủ trong gia đình. Bạn tự tạo tổ ấm theo cách riêng.",
"Lilith nhà 5: đam mê mãnh liệt, sự sáng tạo khác thường. Bạn cần tự do trong tình yêu và thể hiện.",
"Lilith nhà 6: sự nổi loạn với công việc gò bó hoặc quy tắc. Bạn cần môi trường làm việc cho phép bạn là chính mình.",
"Lilith nhà 7: quan hệ có thể chứa đấu tranh quyền lực hoặc sự hấp dẫn khó cưỡng. Bạn đòi hỏi sự bình đẳng.",
"Lilith nhà 8: ham muốn sâu sắc, sự quan tâm đến cấm kỵ. Đây là nơi bạn có sức mạnh biến đổi.",
"Lilith nhà 9: sự nổi loạn với giáo điều, tôn giáo. Bạn tìm kiếm sự thật theo cách riêng.",
"Lilith nhà 10: bạn có thể không theo con đường sự nghiệp truyền thống, hoặc có hình ảnh khác lạ trong xã hội.",
"Lilith nhà 11: cảm giác lạc lõng trong nhóm. Bạn có thể tìm thấy cộng đồng của những người khác biệt.",
"Lilith nhà 12: những ham muốn hoặc nỗi sợ ẩn sâu trong vô thức. Đời sống tâm linh có thể giúp bạn hòa giải với chúng."];
// Chức năng của từng điểm (cụm danh từ, dùng để ghép câu góc chiếu)
LG.fn={Sun:"bản ngã và ý chí sống",Moon:"cảm xúc và nhu cầu được an toàn",Mercury:"cách suy nghĩ và giao tiếp",Venus:"tình cảm, thẩm mỹ và những gì bạn trân trọng",Mars:"ý chí hành động và ham muốn",Jupiter:"niềm tin, sự lạc quan và mong muốn mở rộng",Saturn:"trách nhiệm, kỷ luật và nỗi sợ thiếu hụt",Uranus:"nhu cầu tự do và đổi mới",Neptune:"trí tưởng tượng, lý tưởng và sự nhạy cảm",Pluto:"sức mạnh nội tâm và khả năng biến đổi",Chiron:"vết thương cũ và năng lực chữa lành",Node:"hướng phát triển của đời bạn",Lilith:"phần bản năng bị dồn nén",ASC:"cách bạn bước ra thế giới",MC:"định hướng sự nghiệp và hình ảnh xã hội",Fortune:"nơi bạn dễ thấy nhẹ nhõm",Vertex:"những cuộc gặp và bước ngoặt đến từ bên ngoài"};
// Mẫu theo loại góc
LG.asp={
conj:{t:"Hợp",fam:"c",x:"Phần {A} và phần {B} gắn chặt vào nhau, luôn hoạt động cùng lúc: khi một bên lên tiếng thì bên kia cũng có mặt. Đây là một điểm nhấn trong lá số, có thể thành thế mạnh nổi bật hoặc thói quen khó tách, tùy cách bạn dùng."},
opp:{t:"Xung",fam:"h",x:"Phần {A} và phần {B} kéo về hai phía. Bạn có thể dao động giữa hai cực, hoặc thấy một bên phản chiếu qua người khác. Bài học là giữ cả hai và tìm điểm cân bằng, thay vì chọn một bỏ một."},
tri:{t:"Tam hợp",fam:"s",x:"Phần {A} và phần {B} chảy cùng một nhịp, tự nhiên và dễ dàng. Đây giống một tài năng bẩm sinh; điều nên để ý là dễ coi nó là hiển nhiên mà không rèn thêm."},
sq:{t:"Vuông",fam:"h",x:"Phần {A} và phần {B} cọ xát nhau, tạo căng thẳng bên trong. Chính sự khó chịu này thôi thúc bạn hành động; theo thời gian, nhiều người biến góc vuông thành động lực và bản lĩnh."},
sext:{t:"Lục hợp",fam:"s",x:"Phần {A} và phần {B} hỗ trợ nhau một cách nhẹ nhàng. Đây là cơ hội hơn là món quà có sẵn: khi bạn chủ động kết nối hai phần này, mọi việc trôi chảy hơn."},
quinc:{t:"Quincunx",fam:"m",x:"Quincunx là góc lệch pha 150°. Phần {A} và phần {B} khó hiểu nhau, như nói hai ngôn ngữ khác nhau. Bạn thường phải điều chỉnh liên tục; sự linh hoạt và chú ý đến chi tiết giúp hai phần này phối hợp được."},
ssext:{t:"Bán lục hợp",fam:"m",x:"Một kết nối nhỏ giữa phần {A} và phần {B}. Nó chỉ phát huy khi bạn có ý thức dùng đến, như một kỹ năng cần luyện."},
ssq:{t:"Bán vuông",fam:"m",x:"Một ma sát nhỏ giữa phần {A} và phần {B}. Nó gây khó chịu âm ỉ, buộc bạn điều chỉnh từng chút."},
sesq:{t:"Vuông rưỡi",fam:"m",x:"Căng thẳng ngầm giữa phần {A} và phần {B}, dễ bùng lên khi bạn chịu áp lực. Nhận ra nó sớm giúp bạn phản ứng bình tĩnh hơn."},
quint:{t:"Ngũ phân",fam:"m",x:"Phần {A} và phần {B} kết hợp theo một cách sáng tạo, riêng biệt. Đây là dấu hiệu của năng khiếu hoặc phong cách cá nhân khó bắt chước."},
biq:{t:"Song ngũ phân",fam:"m",x:"Phần {A} và phần {B} kết hợp theo một cách sáng tạo, riêng biệt. Đây là dấu hiệu của năng khiếu hoặc phong cách cá nhân khó bắt chước."}};
// Câu riêng cho các cặp hành tinh cá nhân: c = hợp, s = hài hòa (tam hợp, lục hợp), h = căng (vuông, xung)
LG.pair={
"Sun|Moon":{c:"Ý chí và cảm xúc của bạn cùng một hướng: điều bạn muốn và điều bạn cần thường trùng nhau, nên bạn sống khá nhất quán và tập trung.",s:"Ý chí và cảm xúc hỗ trợ nhau. Bạn thường cảm thấy hài hòa bên trong và dễ thích nghi.",h:"Điều bạn muốn và điều bạn cần có lúc mâu thuẫn. Bạn có thể giằng co giữa lý trí và cảm xúc; hiểu cả hai nhu cầu giúp bạn bớt mệt."},
"Sun|Mercury":{c:"Suy nghĩ và bản ngã gắn liền: bạn nói đúng điều mình nghĩ và rất đồng nhất với ý kiến của mình. Hãy để ý khả năng khó nhìn vấn đề từ phía khác."},
"Sun|Venus":{c:"Bạn có duyên, dễ mến và yêu cái đẹp. Bạn muốn được yêu thương và biết cách làm người khác thấy dễ chịu."},
"Sun|Mars":{c:"Năng lượng dồi dào, dũng cảm và quyết đoán. Bạn hành động mạnh mẽ, đôi khi nóng vội.",s:"Ý chí và hành động hợp nhau: bạn có sức bền và biết dùng năng lượng hiệu quả.",h:"Bạn có nhiều năng lượng nhưng dễ va chạm, nóng giận hoặc thúc ép bản thân quá mức. Thể thao và mục tiêu rõ ràng giúp xả năng lượng."},
"Sun|Jupiter":{c:"Bạn lạc quan, hào phóng và có niềm tin vào bản thân. Cơ hội thường tới khi bạn mạnh dạn.",s:"Bạn dễ gặp may, có lòng tin và tinh thần rộng mở. Người khác thường muốn giúp bạn.",h:"Bạn có xu hướng ôm đồm, hứa nhiều hoặc tự tin quá mức. Học cách đặt giới hạn giúp bạn đi xa hơn."},
"Sun|Saturn":{c:"Bạn nghiêm túc, có trách nhiệm từ sớm. Thành công đến chậm nhưng vững chắc.",s:"Bạn kỷ luật, kiên nhẫn và biết xây dựng từng bước. Người lớn tuổi hoặc cấp trên thường hỗ trợ bạn.",h:"Bạn có thể cảm thấy bị kìm hãm, thiếu tự tin hoặc phải tự chứng minh bản thân. Theo thời gian, đây là nguồn sức mạnh và sự kiên định."},
"Moon|Mercury":{c:"Suy nghĩ và cảm xúc gắn chặt: bạn nói ra cảm xúc dễ dàng, có trí nhớ cảm xúc tốt.",s:"Bạn diễn đạt cảm xúc khéo léo và hiểu người khác bằng trực giác.",h:"Lý trí và cảm xúc đôi khi không đồng điệu. Bạn có thể nói một đằng nghĩ một nẻo, hoặc lo nghĩ nhiều."},
"Moon|Venus":{c:"Bạn dịu dàng, giàu tình cảm và biết chăm sóc. Bạn cần sự hài hòa và cái đẹp quanh mình.",s:"Bạn dễ mến, có khiếu thẩm mỹ và quan hệ cảm xúc êm đềm.",h:"Nhu cầu cảm xúc và điều bạn mong muốn trong tình yêu có lúc không khớp. Bạn có thể tìm an ủi qua mua sắm hoặc ăn uống."},
"Moon|Mars":{c:"Cảm xúc mạnh mẽ, phản ứng nhanh. Bạn bảo vệ người thân quyết liệt nhưng cũng dễ nóng.",s:"Bạn có can đảm cảm xúc, dám làm theo điều mình cảm thấy.",h:"Cảm xúc dễ bùng nổ, nóng nảy hoặc dễ bị kích động. Tìm cách giải tỏa lành mạnh là điều quan trọng."},
"Moon|Jupiter":{c:"Bạn rộng lượng, lạc quan và có tấm lòng lớn. Bạn dễ được người khác che chở.",s:"Cảm xúc có xu hướng lạc quan, gắn bó với gia đình. Bạn có tinh thần lạc quan.",h:"Bạn dễ phóng đại cảm xúc hoặc nuông chiều bản thân. Cân bằng giữa cho và nhận là bài học."},
"Moon|Saturn":{c:"Cảm xúc kiềm chế, bạn có thể cảm thấy phải tự lập sớm về mặt cảm xúc. Bạn rất đáng tin cậy.",s:"Bạn ổn định về cảm xúc, có trách nhiệm và kiên nhẫn.",h:"Bạn có thể cảm thấy cô đơn hoặc khó mở lòng. Học cách cho phép mình được yếu đuối giúp bạn nhẹ nhõm."},
"Mercury|Venus":{c:"Lời nói duyên dáng, có khiếu nghệ thuật, viết lách hoặc ngoại giao.",s:"Bạn ăn nói dễ nghe, có khiếu thẩm mỹ và biết cách làm hòa."},
"Mercury|Mars":{c:"Tư duy nhanh, lời nói sắc bén, thích tranh luận. Cẩn thận nói lời nóng giận.",s:"Bạn suy nghĩ quyết đoán, nói rõ ràng và hành động theo kế hoạch.",h:"Bạn dễ tranh cãi, lời nói thẳng đến mức gây tổn thương. Học cách lắng nghe giúp bạn thuyết phục tốt hơn."},
"Mercury|Jupiter":{c:"Bạn có tầm nhìn rộng, ham học và giỏi truyền đạt ý tưởng lớn.",s:"Trí tuệ rộng mở, lạc quan. Bạn học dễ và giỏi giảng dạy.",h:"Bạn có thể nói nhiều, phóng đại hoặc bỏ qua chi tiết. Tập trung vào thực tế giúp bạn hiệu quả hơn."},
"Mercury|Saturn":{c:"Tư duy nghiêm túc, cẩn trọng và có chiều sâu. Bạn nói ít nhưng chắc.",s:"Bạn suy nghĩ có hệ thống, kiên nhẫn và giỏi tập trung.",h:"Bạn có thể tự nghi ngờ khả năng trí tuệ của mình hoặc lo lắng nhiều. Kiên trì thường giúp bạn trở thành chuyên gia."},
"Venus|Mars":{c:"Sức hút mạnh mẽ, đam mê trong tình yêu. Bạn biết cân bằng giữa cho và nhận.",s:"Tình yêu và ham muốn hài hòa. Bạn hấp dẫn và biết thể hiện tình cảm.",h:"Có căng thẳng giữa điều bạn muốn và cách bạn yêu. Quan hệ có thể nhiều đam mê nhưng cũng nhiều xung đột."},
"Venus|Jupiter":{c:"Bạn rộng lượng, yêu đời và thường cởi mở trong tình cảm và tiền bạc.",s:"Bạn được yêu mến, có gu thẩm mỹ và thường khéo thu hút cơ hội về tiền bạc.",h:"Bạn có thể chi tiêu quá đà hoặc kỳ vọng quá cao trong tình yêu."},
"Venus|Saturn":{c:"Bạn nghiêm túc trong tình cảm, chung thủy nhưng có thể dè dặt.",s:"Tình cảm bền vững, bạn coi trọng cam kết và trách nhiệm.",h:"Bạn có thể sợ bị từ chối hoặc cảm thấy chưa đủ đáng yêu. Theo thời gian, tình cảm trở nên sâu và bền."},
"Mars|Jupiter":{c:"Năng lượng lớn, nhiệt huyết và dám mạo hiểm. Bạn theo đuổi mục tiêu lớn.",s:"Bạn hành động tự tin, gặp may khi chủ động.",h:"Bạn có thể liều lĩnh, làm quá sức hoặc thiếu kiên nhẫn."},
"Mars|Saturn":{c:"Bạn có sức bền phi thường và kỷ luật cao, nhưng đôi khi tự kìm hãm.",s:"Bạn biết dùng năng lượng có kế hoạch, làm việc bền bỉ.",h:"Bạn có thể cảm thấy bị cản trở, bực bội khi không tiến nhanh được. Học cách kiên nhẫn biến đây thành sức mạnh."},
"Jupiter|Saturn":{c:"Bạn cân bằng giữa mở rộng và giữ gìn. Bạn xây dựng thành công một cách thực tế.",s:"Bạn biết khi nào tiến, khi nào dừng. Kế hoạch dài hạn thường thành công.",h:"Bạn dao động giữa lạc quan và thận trọng. Tìm nhịp độ phù hợp giúp bạn ổn định."}};
// Nghịch hành
LG.retro={Mercury:"Sao Thủy nghịch hành: bạn thường suy nghĩ kỹ, xem lại nhiều lần trước khi nói. Tư duy hướng vào trong, có thể độc đáo.",Venus:"Sao Kim nghịch hành: bạn có cách yêu và đánh giá giá trị riêng, có thể cần thời gian để hiểu mình muốn gì trong tình cảm.",Mars:"Sao Hỏa nghịch hành: năng lượng hướng vào trong, bạn hành động sau khi cân nhắc. Sự tức giận có thể bị dồn nén.",Jupiter:"Sao Mộc nghịch hành: bạn tìm niềm tin và ý nghĩa sống theo cách riêng, từ bên trong.",Saturn:"Sao Thổ nghịch hành: bạn tự đặt ra kỷ luật và tiêu chuẩn riêng, có thể khắt khe với bản thân.",Uranus:"Sao Thiên Vương nghịch hành: sự đổi mới diễn ra trong nội tâm trước khi thể hiện ra ngoài.",Neptune:"Sao Hải Vương nghịch hành: trực giác và lý tưởng hướng vào trong, bạn cần phân biệt rõ mơ và thực.",Pluto:"Sao Diêm Vương nghịch hành: sự biến đổi diễn ra sâu bên trong, bạn có sức mạnh nội tâm lớn.",Chiron:"Chiron nghịch hành: quá trình chữa lành hướng vào bên trong, bạn có thể tự chữa lành nhiều hơn là tìm kiếm từ bên ngoài."};
LG.retroNote="Gần một nửa số người có Sao Thiên Vương, Hải Vương, Diêm Vương nghịch hành, nên vị trí này mang tính thế hệ.";
// Transit: hành tinh đang chạy so với lá số gốc. c = hợp, s = hài hòa (tam hợp, lục hợp), h = căng (vuông, xung), m = góc phụ
// d = khoảng thời gian cảm nhận rõ với orb transit thông thường; hs = khi đi qua một nhà của lá số gốc ({H} = lĩnh vực nhà)
LG.tr={
Sun:{d:"khoảng hai, ba ngày",
 c:"Trong vài ngày, phần này nổi bật: bạn dễ được chú ý, có thêm sức sống để bắt đầu việc mới và nhìn rõ điều mình muốn.",
 s:"Vài ngày hợp để thể hiện mình, nhận được sự ủng hộ và làm việc với nhiều năng lượng hơn.",
 h:"Ý muốn của bạn và hoàn cảnh có thể va nhau, dễ mệt hoặc dễ tự ái. Đây là lúc thấy rõ điều cần điều chỉnh.",
 m:"Một vài việc nhỏ cần sắp xếp lại; ảnh hưởng thoáng qua.",
 hs:"Khoảng một tháng, sự chú ý và sức lực của bạn dồn nhiều hơn vào {H}."},
Moon:{d:"vài giờ",
 c:"Cảm xúc quanh phần này dâng lên trong vài giờ; bạn nhạy hơn với nhu cầu của mình và của người khác.",
 s:"Tâm trạng dễ chịu, hợp để chăm sóc bản thân và gần gũi người thân.",
 h:"Tâm trạng dễ dao động, dễ phản ứng theo cảm xúc. Chuyện nhỏ nên để qua vài giờ rồi hãy quyết.",
 m:"Một gợn cảm xúc nhỏ, qua nhanh.",
 hs:"Khoảng hai ngày, cảm xúc và nhu cầu của bạn xoay quanh {H}."},
Mercury:{d:"vài ngày, lâu hơn nếu đang nghịch hành",
 c:"Đầu óc bạn tập trung vào phần này, có nhiều tin tức, trao đổi và ý tưởng liên quan. Hợp để viết, nói chuyện và lên kế hoạch.",
 s:"Suy nghĩ thông suốt, giao tiếp trôi chảy, dễ thỏa thuận hoặc học được điều mới.",
 h:"Dễ hiểu lầm, tranh luận hoặc nghĩ quá nhiều. Nên đọc kỹ, nói chậm và kiểm tra lại giấy tờ.",
 m:"Vài chi tiết cần nói rõ hơn hoặc điều chỉnh lại.",
 hs:"Suy nghĩ, trao đổi và giấy tờ của bạn xoay quanh {H} trong vài tuần."},
Venus:{d:"vài ngày",
 c:"Phần này trở nên mềm mại, dễ chịu hơn: dễ có niềm vui, sự quý mến, hoặc mong muốn làm đẹp, mua sắm.",
 s:"Quan hệ êm ái, dễ hòa giải; hợp để gặp gỡ, tận hưởng và bày tỏ tình cảm.",
 h:"Dễ chiều theo ham muốn, chi tiêu quá tay hoặc thấy thiếu được yêu thương. Nên để ý cân bằng giữa cho và nhận.",
 m:"Một chút khác biệt về sở thích hay giá trị cần dung hòa.",
 hs:"Vài tuần này, niềm vui, tình cảm và chuyện tiền bạc nhỏ dễ đến qua {H}."},
Mars:{d:"khoảng một tuần",
 c:"Năng lượng dồn vào phần này, bạn muốn hành động ngay. Hợp để khởi động việc mới, nhưng dễ nóng vội.",
 s:"Bạn có sức đẩy để làm việc, quyết đoán và vượt qua trở ngại.",
 h:"Dễ bực bội, va chạm hoặc vội vàng. Nên dồn sức vào vận động và tránh quyết định lúc đang nóng.",
 m:"Một chút sốt ruột; cần chỉnh lại nhịp làm việc.",
 hs:"Khoảng sáu tuần, bạn dồn nhiều sức lực, và cũng dễ có va chạm, quanh {H}."},
Jupiter:{d:"vài tuần, có thể lặp lại khi Sao Mộc nghịch hành",
 c:"Giai đoạn mở rộng và lạc quan cho phần này: dễ có cơ hội, người giúp đỡ hoặc tầm nhìn mới. Chỉ cần tránh hứa hay ôm quá nhiều.",
 s:"Giai đoạn nhiều cơ hội; mọi việc ở đây dễ phát triển nếu bạn chủ động nắm lấy cơ hội.",
 h:"Dễ quá đà, tự tin thái quá hoặc phung phí. Cơ hội vẫn có, nhưng cần biết điểm dừng.",
 m:"Một cơ hội nhỏ, cần điều chỉnh một chút mới dùng được.",
 hs:"Khoảng một năm, {H} là vùng đời được mở rộng, dễ gặp cơ hội."},
Saturn:{d:"vài tuần đến vài tháng, thường lặp lại hai, ba lần",
 c:"Giai đoạn thử thách và trưởng thành cho phần này: bạn thấy rõ giới hạn, trách nhiệm tăng lên, nhưng những gì xây lúc này thường bền.",
 s:"Hợp để củng cố, lập kế hoạch dài hạn và làm việc kiên trì; kết quả đến chậm nhưng chắc.",
 h:"Bạn có thể thấy chậm lại, bị cản trở hoặc nặng nề. Đây là lúc sửa phần nền móng chưa vững, thay vì cố đẩy nhanh.",
 m:"Một trách nhiệm nhỏ hoặc sự trì hoãn cần kiên nhẫn.",
 hs:"Khoảng hai, ba năm, {H} đòi hỏi bạn nghiêm túc, kỷ luật và xây lại cho vững."},
Uranus:{d:"nhiều tháng, thường lặp lại hai, ba lần",
 c:"Phần này muốn đổi mới; có thể có bất ngờ hoặc thay đổi đột ngột. Hợp để thử một cách làm khác hẳn.",
 s:"Thay đổi đến theo hướng dễ chịu; ý tưởng mới và sự tự do giúp bạn làm mới phần này.",
 h:"Dễ bồn chồn, muốn phá khuôn cũ hoặc gặp biến động ngoài dự tính. Giữ sự linh hoạt thường giúp bạn nhiều.",
 m:"Những thay đổi nhỏ, bất chợt cần thích nghi.",
 hs:"Nhiều năm, {H} là nơi bạn trải qua thay đổi, bất ngờ và nhu cầu tự do."},
Neptune:{d:"nhiều tháng, thường lặp lại hai, ba lần",
 c:"Ranh giới của phần này trở nên mờ đi: giàu cảm hứng và lòng trắc ẩn, nhưng cũng dễ mơ hồ hoặc ảo tưởng.",
 s:"Trực giác và trí tưởng tượng mạnh; hợp cho sáng tạo, nghệ thuật và đời sống tinh thần.",
 h:"Dễ mất phương hướng, hiểu lầm hoặc kỳ vọng sai. Nên kiểm tra thông tin và chưa vội quyết khi còn mơ hồ.",
 m:"Một chút mơ hồ cần làm rõ.",
 hs:"Nhiều năm, {H} nhuốm màu lý tưởng, cảm hứng, và đôi khi mơ hồ."},
Pluto:{d:"nhiều tháng, thường lặp lại hai, ba lần",
 c:"Giai đoạn biến đổi sâu cho phần này: điều cũ có thể kết thúc để nhường chỗ cho điều mới mạnh mẽ hơn.",
 s:"Bạn có sức mạnh nội tâm để thay đổi tận gốc; hợp để chữa lành và làm mới mình.",
 h:"Có thể gặp tranh giành quyền lực, khủng hoảng hoặc phải buông bỏ điều khó buông. Đây là sức ép giúp bạn tái sinh.",
 m:"Một áp lực ngầm cần nhận ra và xử lý.",
 hs:"Nhiều năm, {H} trải qua biến đổi sâu, buông bỏ và tái tạo."},
Chiron:{d:"vài tháng",
 c:"Vết thương cũ liên quan đến phần này có thể được gợi lại, và đây cũng là cơ hội để chữa lành.",
 s:"Thời gian hợp để chữa lành, học từ trải nghiệm cũ và giúp người khác.",
 h:"Bạn dễ nhạy cảm hoặc thấy mình chưa đủ. Nhìn thẳng vào nỗi đau giúp bạn hiểu mình hơn.",
 m:"Một nỗi nhạy cảm nhỏ cần được để ý.",
 hs:"Vài năm, {H} là nơi những tổn thương cũ hiện lên để được chữa lành."},
Node:{d:"vài tuần",
 c:"Phần này gắn với hướng phát triển của bạn lúc này; những cuộc gặp và cơ hội có thể đẩy bạn đi tiếp.",
 s:"Hợp để phát triển phần này theo hướng mới.",
 h:"Bạn có thể phải chọn giữa thói quen cũ và hướng đi mới.",
 m:"Một gợi ý nhỏ về hướng đi.",
 hs:"Khoảng một năm rưỡi, {H} là nơi bạn được mời phát triển theo hướng mới."},
Lilith:{d:"khoảng hai tuần",
 c:"Phần bản năng và những điều bị dồn nén quanh phần này dễ trỗi dậy; hãy thành thật với mong muốn của mình.",
 s:"Bạn dễ tự tin thể hiện phần bản năng, độc lập của mình.",
 h:"Dễ thấy bị kìm hãm hoặc muốn nổi loạn. Nhận ra cảm giác này giúp bạn không bị cuốn theo.",
 m:"Một cảm giác khó chịu thoáng qua.",
 hs:"Khoảng chín tháng, {H} là nơi những mong muốn bị dồn nén dễ trỗi dậy."}};
LG.trVerb={c:"hợp",s:"tạo góc hài hòa với",h:"tạo góc căng với",m:"tạo góc phụ với"};
// Composite và Davison: lá số của mối quan hệ. Văn viết cho "hai người", không cho từng người.
// c = hợp, s = hài hòa (tam hợp, lục hợp), h = căng (vuông, xung)
LG.cmp={};
LG.cmp.fn={Sun:"mục đích chung và sức sống của mối quan hệ",Moon:"nhu cầu cảm xúc chung và cảm giác như ở nhà",Mercury:"cách hai người trò chuyện và bàn bạc",Venus:"sự yêu thương, niềm vui và những gì hai người cùng trân trọng",Mars:"động lực chung, ham muốn và cách hai người xử lý bất đồng",Jupiter:"niềm tin chung, sự rộng lượng và cơ hội cùng lớn lên",Saturn:"cam kết, trách nhiệm và những giới hạn của mối quan hệ",Uranus:"nhu cầu tự do và những thay đổi bất ngờ",Neptune:"giấc mơ chung và xu hướng lý tưởng hóa nhau",Pluto:"sức mạnh và khả năng biến đổi sâu của mối quan hệ",Chiron:"vết thương chung và khả năng chữa lành cho nhau",Node:"hướng phát triển chung",SNode:"những gì đã quen thuộc với cả hai",Lilith:"phần bản năng và những điều khó nói giữa hai người",ASC:"hình ảnh của hai người trước người ngoài",MC:"mục tiêu chung và vai trò của hai người trong xã hội"};
LG.cmp.house=["cách hai người xuất hiện cùng nhau và bản sắc của cặp đôi","tiền bạc, tài sản chung và những gì hai người coi trọng","trò chuyện hằng ngày, học hỏi và việc đi lại","nhà cửa, gia đình và cảm giác thuộc về","niềm vui, lãng mạn, sáng tạo và con cái","công việc thường ngày, chăm sóc nhau và nếp sinh hoạt","sự gắn kết một với một, cam kết và cách hai người đối diện người ngoài","sự thân mật, tài chính chung và những biến đổi sâu","lý tưởng chung, du lịch, học hỏi và niềm tin","mục tiêu chung, danh tiếng và vai trò của cặp đôi trong xã hội","bạn bè chung, cộng đồng và ước mơ dài hạn","những điều riêng tư, kín đáo và đời sống nội tâm của mối quan hệ"];
LG.cmp.asc=[
"Hai người xuất hiện cùng nhau như một cặp năng động, thẳng thắn, thích bắt đầu việc mới. Mối quan hệ thường hình thành nhanh và cần có việc để cùng làm.",
"Mối quan hệ trông vững vàng, điềm tĩnh và dễ chịu. Hai người thích sự ổn định, những niềm vui giản dị và tiến từng bước.",
"Cặp đôi hoạt bát, tò mò và linh hoạt. Người ngoài thấy hai người như hai người bạn có nói chuyện mãi không hết.",
"Mối quan hệ mang không khí gia đình, che chở và ấm áp. Ở bên nhau, hai người tạo cảm giác như một mái nhà.",
"Hai người nổi bật khi đi cùng nhau: ấm áp, hào phóng và thích được ghi nhận như một cặp.",
"Mối quan hệ thực tế và chu đáo, thể hiện qua việc giúp nhau trong những việc cụ thể. Người ngoài thấy hai người cẩn thận và đáng tin.",
"Cặp đôi hài hòa, lịch thiệp, coi trọng sự công bằng và cái đẹp. Hai người dễ được khen là đẹp đôi.",
"Mối quan hệ sâu, kín đáo và mãnh liệt. Hai người giữ nhiều điều cho riêng mình và gắn bó bằng sự tin cậy.",
"Cặp đôi phóng khoáng, thích khám phá, học hỏi và đi xa. Mối quan hệ cần không gian để lớn lên.",
"Mối quan hệ nghiêm túc, có mục tiêu và trách nhiệm. Người ngoài thấy hai người chín chắn và bền bỉ.",
"Cặp đôi độc lập, có phần khác thường, coi trọng tình bạn và sự tự do của nhau.",
"Mối quan hệ mềm mại, giàu cảm xúc và trực giác. Hai người dễ hiểu nhau mà không cần nhiều lời."];
LG.cmp.sunH=[
"Mối quan hệ có bản sắc rõ: hai người được nhìn nhận như một cặp, và chính mối quan hệ giúp mỗi người tự tin hơn.",
"Mục đích chung gắn với việc xây nền tảng vật chất, tài sản và những giá trị hai người cùng coi trọng.",
"Mối quan hệ sống nhờ trò chuyện, học hỏi và trao đổi. Hai người có thể là bạn đồng hành về suy nghĩ của nhau.",
"Trọng tâm là nhà cửa, gia đình và cảm giác thuộc về. Mối quan hệ hướng tới việc xây một tổ ấm.",
"Đây là mối quan hệ để tận hưởng: lãng mạn, sáng tạo, vui chơi, và có thể là con cái.",
"Mối quan hệ gắn với công việc chung và đời sống hằng ngày. Hai người hợp để cùng làm và chăm sóc nhau.",
"Trọng tâm là sự gắn kết một với một. Mối quan hệ được định nghĩa bởi cam kết và sự đồng hành, rất hợp với hôn nhân hoặc làm đối tác.",
"Mối quan hệ sâu và mang tính biến đổi: hai người chia sẻ sự thân mật, tài chính chung và cùng đi qua những thay đổi lớn.",
"Mối quan hệ mở rộng tầm nhìn: hai người cùng học, cùng đi xa hoặc cùng theo đuổi một niềm tin, một lý tưởng.",
"Mối quan hệ hướng ra ngoài, có mục tiêu xã hội hoặc nghề nghiệp. Hai người thường được biết đến như một cặp, hoặc cùng làm một việc chung.",
"Mối quan hệ có tinh thần của tình bạn, gắn với cộng đồng, bạn bè chung và những ước mơ dài hạn.",
"Mối quan hệ mang tính riêng tư, có phần đứng sau hậu trường. Nó nuôi dưỡng đời sống nội tâm và đôi khi đòi hỏi sự hy sinh."];
LG.cmp.moonH=[
"Cảm xúc giữa hai người hiện ra rõ và chân thật; hai người phản ứng với nhau nhanh, người ngoài dễ thấy sự gắn bó.",
"Hai người thấy an toàn khi có nền tảng vật chất ổn định và những thói quen hưởng thụ chung.",
"Hai người cần trò chuyện hằng ngày để thấy gần nhau. Những tin nhắn và cuộc nói chuyện nhỏ là chất keo của mối quan hệ.",
"Nhu cầu chung lớn nhất là một mái nhà ấm áp; hai người thấy yên lòng nhất khi ở nhà bên nhau.",
"Hai người nuôi dưỡng nhau bằng niềm vui và sự lãng mạn, nên mối quan hệ cần những lúc chơi cùng nhau.",
"Hai người thể hiện sự quan tâm qua việc chăm sóc cụ thể và nếp sinh hoạt chung.",
"Hai người cần cảm giác là một đội, cùng nhau đối diện thế giới. Sự đồng hành là nguồn an toàn của cả hai.",
"Cảm xúc giữa hai người sâu và mạnh; sự tin cậy trọn vẹn là điều cả hai cần.",
"Hai người thấy gần nhau nhất khi cùng khám phá, đi xa, hoặc chia sẻ niềm tin và ý nghĩa sống.",
"Cảm xúc của mối quan hệ gắn với mục tiêu chung và hình ảnh bên ngoài; hai người cần thấy mình cùng tiến về phía trước.",
"Hai người cần sự thân thiện, tự do và một vòng bạn bè chung; tình bạn là nền của tình cảm.",
"Cảm xúc của mối quan hệ có phần kín đáo, khó nói thành lời; hai người cần những khoảng yên tĩnh riêng bên nhau."];
LG.cmp.pair={
"Sun|Moon":{c:"Ý chí và cảm xúc của mối quan hệ hòa làm một: điều hai người muốn cùng làm cũng là điều khiến cả hai thấy yên lòng. Đây là một trong những dấu hiệu gắn kết mạnh nhất của lá số chung.",s:"Mục tiêu chung và nhu cầu cảm xúc hỗ trợ nhau, nên mối quan hệ thường vận hành êm và ít phải gồng.",h:"Điều mối quan hệ hướng tới và điều hai người cần để thấy an toàn có lúc kéo về hai phía. Nói rõ nhu cầu ở mỗi giai đoạn giúp hai người không bỏ quên cảm xúc vì mục tiêu, hay ngược lại."},
"Sun|Mercury":{c:"Mối quan hệ xoay quanh việc trao đổi ý tưởng; hai người nói chuyện nhiều và hợp để cùng lên kế hoạch.",s:"Hai người dễ biến mục tiêu chung thành lời nói và kế hoạch cụ thể.",h:"Lời nói dễ chạm vào cái tôi. Nghe trọn ý trước khi đáp giúp hai người hiểu nhau hơn."},
"Sun|Venus":{c:"Sự trìu mến nằm ở trung tâm của mối quan hệ: hai người thích ở bên nhau, dễ cùng tận hưởng, và người ngoài thường thấy cặp đôi dễ mến.",s:"Mối quan hệ có sẵn thiện cảm và sự dễ chịu, hợp để cùng làm những việc đẹp, vui hoặc gặp gỡ mọi người.",h:"Mong muốn được yêu thương và mục tiêu chung đôi khi lệch nhau; hai người cần dành chỗ cho niềm vui chứ không chỉ cho việc phải làm."},
"Sun|Mars":{c:"Mối quan hệ nhiều năng lượng, thích hành động và có chút cạnh tranh. Hai người làm được nhiều việc nhưng cũng dễ nóng.",s:"Hai người cùng có động lực, quyết định nhanh và hợp để theo đuổi một mục tiêu cụ thể.",h:"Năng lượng dồi dào nhưng dễ thành va chạm ý chí. Một mục tiêu chung đủ lớn, hay vận động cùng nhau, giúp xả bớt sức nóng."},
"Sun|Jupiter":{c:"Mối quan hệ rộng lượng và lạc quan, giúp cả hai lớn lên và tin vào nhau hơn.",s:"Sự hào phóng và cởi mở đi cùng mối quan hệ; hai người hợp để cùng học, đi xa hoặc mở rộng việc chung.",h:"Hứng khởi nhưng dễ quá đà: hứa nhiều, tiêu nhiều hoặc đặt mục tiêu quá sức. Giữ một chút thực tế là đủ."},
"Sun|Saturn":{c:"Mối quan hệ nghiêm túc, có trách nhiệm và hướng tới lâu dài, nhưng có lúc thiếu sự nhẹ nhõm. Hai người cần tự nhắc mình vui chơi.",s:"Một nền móng vững: hai người biết cam kết, kiên nhẫn và xây dựng từng bước.",h:"Mối quan hệ dễ thấy bị đè nặng bởi bổn phận, kỳ vọng hay hoàn cảnh bên ngoài. Khi vượt qua được, nó thường bền hơn."},
"Sun|Uranus":{c:"Mối quan hệ khác thường, tự do và nhiều thay đổi; nó giúp cả hai sống thật với mình hơn.",s:"Hai người khuyến khích nhau đổi mới và dám thử điều chưa ai làm.",h:"Dễ có những thay đổi đột ngột. Hai người cần cân bằng giữa tự do của mỗi người và cam kết chung."},
"Sun|Neptune":{c:"Mối quan hệ giàu cảm hứng và mơ mộng, có thể gắn với một lý tưởng hay đời sống tinh thần; mục tiêu chung đôi khi mơ hồ.",s:"Hai người có lòng trắc ẩn và hiểu nhau mà không cần nói nhiều.",h:"Dễ mơ hồ, hiểu lầm hoặc hy sinh quá mức. Hai người cần nói rõ với nhau mình thật sự muốn gì."},
"Sun|Pluto":{c:"Mối quan hệ mạnh và có sức biến đổi; nó thường làm thay đổi hướng đi của cả hai.",s:"Hai người cùng có sức tái tạo và vượt qua khó khăn cùng nhau.",h:"Có giằng co về quyền lực hoặc cảm giác bị chi phối. Tôn trọng ranh giới của nhau là điều cần nhất."},
"Moon|Mercury":{c:"Hai người dễ nói chuyện về cảm xúc và hiểu nhau qua lời nói hằng ngày.",s:"Trò chuyện giữa hai người êm và ân cần, hợp để cùng lo chuyện nhà.",h:"Lý trí và cảm xúc có lúc lệch nhau khi bàn bạc. Hỏi nhau cần được lắng nghe hay cần lời khuyên trước khi nói."},
"Moon|Venus":{c:"Mối quan hệ ấm áp và dịu dàng; hai người chăm sóc nhau một cách tự nhiên và tạo được không gian thân thuộc.",s:"Hai người dễ chiều nhau và dễ làm nhau vui, nên đời sống hằng ngày bên nhau thường êm.",h:"Cách thể hiện tình cảm và điều mỗi người cần để thấy an toàn có lúc không khớp. Những cử chỉ nhỏ, đều đặn có tác dụng hơn lời hứa lớn."},
"Moon|Mars":{c:"Cảm xúc trong mối quan hệ mạnh và thẳng; hai người phản ứng nhanh với nhau, nồng nhiệt nhưng dễ bùng.",s:"Hai người bảo vệ nhau và chủ động lo cho đời sống chung.",h:"Cảm xúc dễ bị khơi lên thành giận dỗi. Tạm dừng một nhịp trước khi phản ứng là kỹ năng đáng giá cho cả hai."},
"Moon|Jupiter":{c:"Mối quan hệ ấm áp, rộng lượng, cho cả hai cảm giác được che chở.",s:"Hai người khiến nhau lạc quan hơn và thấy mình được ủng hộ.",h:"Dễ nuông chiều nhau hoặc kỳ vọng quá nhiều; một chút chừng mực giữ cho mối quan hệ cân bằng."},
"Moon|Saturn":{c:"Cảm xúc được giữ kín và có kiểm soát; hai người đáng tin với nhau nhưng có lúc thấy thiếu ấm áp.",s:"Hai người tạo cho nhau cảm giác ổn định và chắc chắn, hợp với cam kết lâu dài.",h:"Một bên hoặc cả hai có lúc thấy cô đơn ngay trong mối quan hệ. Chủ động nói về cảm xúc, dù khó, giúp gỡ sự lạnh nhạt."},
"Moon|Pluto":{c:"Cảm xúc sâu và mãnh liệt; hai người gắn bó mạnh nhưng dễ có tính chiếm hữu.",s:"Hai người hiểu nhau ở tầng sâu và giúp nhau chữa lành cảm xúc.",h:"Cảm xúc dễ bị dồn nén rồi bùng ra. Nói chuyện thật lòng thường xuyên giúp tránh tích tụ."},
"Mercury|Venus":{c:"Lời lẽ giữa hai người dịu dàng và khéo léo; hợp để cùng làm việc sáng tạo hoặc giao tiếp.",s:"Hai người nói chuyện dễ chịu và biết cách khen nhau.",h:"Có lúc hai người nói tránh để giữ hòa khí; đôi khi cần nói thẳng hơn."},
"Mercury|Mars":{c:"Trò chuyện sôi nổi, nhanh và thẳng; hai người tranh luận nhiều nhưng cũng quyết nhanh.",s:"Hai người biến ý tưởng thành hành động nhanh.",h:"Dễ cãi nhau vì lời nói vội. Thống nhất cách tranh luận công bằng giúp rất nhiều."},
"Venus|Mars":{c:"Sức hút và sự lãng mạn mạnh: mối quan hệ có lửa, có ham muốn và có năng lượng để cùng theo đuổi điều hai người thích.",s:"Tình cảm và hành động đi cùng nhau: hai người vừa muốn gần nhau vừa biết cùng làm, nên sức hút giữ được lâu.",h:"Có sức hút nhưng cũng dễ cọ xát: lúc một bên muốn gần gũi thì bên kia muốn hành động, hoặc ngược lại. Hiểu nhịp của nhau giúp sức hút không thành tranh cãi."},
"Venus|Jupiter":{c:"Một góc rất thuận cho tình cảm: hai người rộng rãi, vui vẻ và dễ tha thứ cho nhau.",s:"Niềm vui và sự hào phóng có sẵn trong mối quan hệ; hai người dễ cùng tận hưởng.",h:"Dễ chiều nhau quá mức, nhất là trong chi tiêu hay ăn uống. Niềm vui vẫn nhiều nếu có chừng mực."},
"Venus|Saturn":{c:"Tình cảm thận trọng và chung thủy; mối quan hệ lớn lên chậm nhưng chắc.",s:"Hai người coi trọng sự tin cậy và cam kết, giữ được tình cảm qua thời gian.",h:"Tình cảm dễ bị kìm lại bởi nỗi sợ, trách nhiệm hay khoảng cách. Thường xuyên ghi nhận và cảm ơn nhau giúp làm ấm mối quan hệ."},
"Venus|Uranus":{c:"Mối quan hệ mới lạ và tự do, có thể bắt đầu bất ngờ; hai người cần không gian riêng để giữ sức hút.",s:"Hai người làm mới tình cảm thường xuyên và tôn trọng sự độc lập của nhau.",h:"Tình cảm thất thường, lúc gần lúc xa. Thỏa thuận rõ về tự do và cam kết giúp mối quan hệ ổn định hơn."},
"Venus|Neptune":{c:"Lãng mạn, mơ mộng và giàu cảm hứng. Hai người dễ lý tưởng hóa nhau, nên cần nhìn nhau như những con người thật.",s:"Mối quan hệ có sự dịu dàng và thấu cảm, có thể gắn với nghệ thuật, âm nhạc hay đời sống tinh thần.",h:"Dễ ảo tưởng hoặc hiểu lầm về nhau. Rõ ràng trong chuyện tiền bạc và lời hứa là điều quan trọng."},
"Venus|Pluto":{c:"Tình cảm mãnh liệt và cuốn hút; mối quan hệ có thể làm cả hai thay đổi sâu sắc.",s:"Hai người gắn bó sâu và sẵn sàng cùng nhau đi qua khủng hoảng.",h:"Dễ có ghen tuông hay giành quyền kiểm soát. Tin tưởng và minh bạch là chìa khóa."},
"Mars|Saturn":{c:"Hành động chung có kỷ luật nhưng dễ bị kìm hãm; hai người cần kiên nhẫn với nhịp của nhau.",s:"Hai người làm việc chung bền bỉ và có kế hoạch.",h:"Dễ thấy bị cản trở hoặc bực bội vì mọi việc chậm. Chia việc rõ ràng giúp giảm áp lực."},
"Mars|Pluto":{c:"Ý chí chung rất mạnh; hai người có thể làm được việc lớn nhưng cũng dễ đối đầu quyết liệt.",s:"Hai người có sức bền và quyết tâm cao khi theo đuổi điều chung.",h:"Bất đồng dễ leo thang thành tranh giành quyền lực. Hai người nên đặt sẵn giới hạn cho những lúc bất đồng."}};
LG.cmp.x={c:"Trong mối quan hệ, {A} và {B} hòa vào nhau, nên hai chủ đề này luôn đi cùng và được thấy rõ.",s:"{A} và {B} hỗ trợ nhau, giúp mối quan hệ vận hành trôi chảy ở phần này.",h:"{A} và {B} kéo về hai phía. Đây là chỗ hai người hay phải điều chỉnh, nhưng cũng là động lực để cùng trưởng thành.",quinc:"{A} và {B} khó khớp với nhau, nên hai người cần điều chỉnh liên tục ở phần này.",m:"{A} và {B} có một mối liên hệ nhẹ; ảnh hưởng tinh tế và thường chỉ thấy rõ khi để ý."};
LG.cmp.ang={
ASC:{c:"{X} hiện rõ trong hình ảnh hai người trước người ngoài và trong cách mối quan hệ bắt đầu mọi việc.",s:"{X} giúp hai người thể hiện mình một cách tự nhiên khi ở bên nhau.",h:"{X} có lúc không khớp với hình ảnh hai người muốn cho người ngoài thấy."},
MC:{c:"{X} gắn chặt với mục tiêu chung và vai trò của hai người trong xã hội.",s:"{X} hỗ trợ mục tiêu chung và hình ảnh của cặp đôi.",h:"{X} có lúc va chạm với mục tiêu chung hay những kỳ vọng từ bên ngoài."}};
LG.cmp.gen="Góc giữa hai hành tinh đi chậm này thường cũng có trong lá số của nhiều người cùng thế hệ, nên ít nói riêng về hai người.";
LG.cmp.retro="Trong lá Davison, hành tinh này nghịch hành: phần đó của mối quan hệ thường cần thời gian nhìn lại và chín muộn hơn.";

// Progressed (secondary progression): một ngày sau khi sinh ứng với một năm tuổi. Mô tả giai đoạn, không phải định mệnh.
LG.pg={
// Mặt Trăng tiến trình theo cung (mỗi cung khoảng 2 đến 2,5 năm)
moonSign:[
"Một giai đoạn cảm xúc mới bắt đầu. Bạn sốt ruột hơn, muốn tự làm, tự quyết và không thích chờ đợi; hợp để khởi động việc mới, chỉ cần để ý tính nóng vội.",
"Bạn cần sự yên ổn, nhịp sống đều và cảm giác an toàn về vật chất. Đây là lúc hợp để tích lũy, chăm sóc cơ thể và tận hưởng những điều giản dị.",
"Đầu óc bận rộn, bạn muốn học, đọc, trò chuyện và đi lại nhiều hơn. Bạn dễ đổi ý và cần điều mới mẻ; hợp để học một kỹ năng hay mở rộng các mối quen biết.",
"Nhu cầu gắn bó, gia đình và tổ ấm nổi lên. Bạn nhạy cảm hơn, muốn chăm sóc người thân hoặc lo chuyện nhà cửa; ký ức và cội nguồn có thể quay lại.",
"Bạn muốn được ghi nhận, được vui và được thể hiện mình. Giai đoạn hợp cho sáng tạo, tình yêu, con cái và những việc mang dấu ấn riêng.",
"Cảm xúc hướng vào việc sắp xếp lại đời sống: công việc, thói quen, sức khỏe. Bạn yên tâm khi mọi thứ ngăn nắp và hữu ích, chỉ cần đừng tự phê bình quá mức.",
"Các mối quan hệ trở thành trung tâm cảm xúc. Bạn muốn có người đồng hành, cần sự hài hòa và công bằng; chuyện hợp tác hay tình cảm dễ được đặt lên bàn.",
"Một giai đoạn cảm xúc sâu và mạnh. Bạn muốn sự thật và sự gắn bó trọn vẹn, sẵn sàng buông những gì không còn hợp; chuyện lòng tin và tiền chung có thể cần xem lại.",
"Bạn khao khát tự do, đi xa, học thêm hoặc tìm ý nghĩa mới. Tâm trạng lạc quan và cởi mở hơn; hợp để mở rộng tầm nhìn, chỉ cần đừng hứa quá sức.",
"Cảm xúc nghiêm túc và thực tế hơn. Bạn tập trung vào mục tiêu, trách nhiệm và thành quả lâu dài; lúc đầu có thể thấy nặng nề nhưng bạn xây được nền chắc.",
"Bạn cần khoảng trời riêng và muốn thử cách sống mới. Bạn bè, cộng đồng và ý tưởng khác thường thu hút bạn; những ràng buộc cũ dễ được nới ra.",
"Một giai đoạn mềm mại, giàu cảm xúc và trực giác. Bạn cần nghỉ ngơi, buông bỏ và chữa lành; đây cũng là lúc khép lại một vòng cũ trước khi Mặt Trăng tiến trình sang Bạch Dương."],
// Mặt Trăng tiến trình đi qua nhà của lá số gốc (mỗi nhà khoảng 2 đến 3 năm)
moonHouse:[
"Bạn chú ý nhiều hơn đến chính mình: hình ảnh, sức khỏe, nhu cầu riêng. Cảm xúc thể hiện ra ngoài rõ hơn, và đây thường là lúc bắt đầu một chương mới cho bản thân.",
"Tiền bạc, tài sản và cảm giác an toàn vật chất chiếm nhiều tâm trí. Hợp để sắp xếp tài chính và hiểu rõ điều gì thật sự có giá trị với bạn.",
"Giai đoạn học hỏi, trao đổi, viết lách và đi lại gần. Anh chị em, hàng xóm hoặc môi trường quanh bạn có vai trò lớn hơn.",
"Nhà cửa, gia đình và cội nguồn đứng ở trung tâm. Có thể có chuyện chuyển nhà, sửa nhà, chăm lo cha mẹ, hoặc đơn giản là bạn cần thời gian ở bên trong.",
"Niềm vui, sáng tạo, tình yêu và con cái được nhấn mạnh. Bạn muốn sống vui hơn và dành thời gian cho điều mình thích.",
"Công việc hằng ngày, thói quen và sức khỏe cần được chăm sóc. Hợp để điều chỉnh lối sống và cách làm việc cho bền.",
"Các mối quan hệ một với một trở nên quan trọng: hôn nhân, đối tác, hợp tác. Bạn hiểu thêm về mình qua người khác.",
"Giai đoạn đi vào chiều sâu: tài chính chung, sự thân mật, những thay đổi lớn bên trong. Có thể bạn phải buông một điều gì đó để được làm mới.",
"Bạn muốn mở rộng: học cao, đi xa, tìm hiểu niềm tin hoặc triết lý sống mới.",
"Sự nghiệp và hình ảnh xã hội được chú ý. Bạn có thể nhận vai trò mới hoặc được nhìn thấy nhiều hơn; cảm xúc gắn với thành tựu.",
"Bạn bè, nhóm, cộng đồng và các mục tiêu dài hạn nổi lên. Hợp để kết nối và nghĩ về tương lai bạn muốn.",
"Giai đoạn hướng vào nội tâm, nghỉ ngơi và khép lại những gì đã cũ. Đây là bước chuẩn bị trước khi Mặt Trăng tiến trình qua Cung Mọc và mở một chu kỳ mới."],
// Mặt Trời tiến trình theo cung (mỗi cung khoảng 30 năm)
sunSign:["chủ động, thẳng thắn và dám bắt đầu hơn","ổn định, bền bỉ, coi trọng giá trị vật chất và cơ thể","tò mò, ham học và linh hoạt trong giao tiếp","hướng về gia đình, cảm xúc và nhu cầu gắn bó","tự tin, sáng tạo và muốn thể hiện bản thân","thực tế, tỉ mỉ, muốn hữu ích và hoàn thiện kỹ năng","coi trọng quan hệ, sự cân bằng và hợp tác","sâu sắc, mạnh mẽ, muốn biến đổi và đi đến tận cùng","cởi mở, muốn khám phá, học hỏi và tìm ý nghĩa","nghiêm túc, có mục tiêu và sẵn sàng nhận trách nhiệm","độc lập, đổi mới và gắn với cộng đồng","nhạy cảm, giàu trực giác và lòng trắc ẩn"],
// Hành tinh tiến trình chạm vào điểm gốc. {Y}: chức năng của điểm gốc. c: hợp, s: hài hòa, h: căng
mv:{
Sun:{c:"Đây là giai đoạn {Y} được chiếu sáng và trở thành trọng tâm; thường đi cùng một quyết định hoặc một khởi đầu đáng nhớ, kéo dài khoảng hai năm quanh lúc chính xác.",s:"{Y} được tiếp thêm sức sống; bạn dễ phát triển phần này một cách tự nhiên và tự tin hơn.",h:"{Y} bị đặt trước thử thách, buộc bạn điều chỉnh và trưởng thành; áp lực này thường để lại kết quả rõ ràng."},
Moon:{c:"Trong vài tháng, {Y} chạm tới cảm xúc của bạn rất rõ; một sự kiện hoặc tâm trạng gắn với chủ đề này dễ xuất hiện.",s:"Vài tháng nhẹ nhịp cho {Y}; bạn thấy dễ chịu và được nâng đỡ ở mảng này.",h:"Vài tháng cảm xúc dễ dao động quanh {Y}; nên lắng nghe mình thay vì phản ứng vội."},
Mercury:{c:"Suy nghĩ của bạn xoay quanh {Y}; hợp để học, viết, bàn bạc và quyết định về chủ đề này.",s:"Bạn dễ hiểu và nói rõ về {Y}; trao đổi, học tập hay giấy tờ liên quan thường trôi chảy hơn.",h:"Có bất đồng hoặc băn khoăn quanh {Y}; cần nói chuyện thẳng thắn và kiểm tra kỹ thông tin."},
Venus:{c:"{Y} được nhìn bằng con mắt yêu thương hơn; tình cảm, cái đẹp hoặc tiền bạc có thể gắn với chủ đề này.",s:"Giai đoạn dễ chịu cho {Y}; quan hệ và niềm vui đến tự nhiên.",h:"Mong muốn được yêu thương và hài hòa va chạm với {Y}; cần cân nhắc giữa điều bạn muốn và điều thật sự hợp."},
Mars:{c:"Năng lượng hành động dồn vào {Y}; bạn quyết liệt và muốn làm ngay, chỉ cần tránh nóng vội.",s:"Bạn có thêm sức và can đảm cho {Y}; nỗ lực lúc này thường mang lại kết quả.",h:"Có xung đột hoặc căng thẳng quanh {Y}; hãy dùng năng lượng này để giải quyết thay vì đối đầu."},
Jupiter:{c:"{Y} được mở rộng, thường đi cùng cơ hội hoặc niềm tin mới. Sao Mộc tiến trình đi rất chậm nên ảnh hưởng kéo dài nhiều năm.",s:"{Y} được nâng đỡ và có thêm cơ hội phát triển trong nhiều năm.",h:"Bạn dễ ôm đồm hoặc kỳ vọng quá mức ở {Y}; cần biết điểm dừng."},
Saturn:{c:"{Y} cần được xây lại cho chắc; trách nhiệm tăng lên nhưng thành quả bền. Sao Thổ tiến trình đi rất chậm nên đây là chủ đề của nhiều năm.",s:"Kỷ luật và sự kiên nhẫn giúp {Y} vững vàng hơn.",h:"{Y} gặp giới hạn hoặc áp lực kéo dài; chậm mà chắc là cách đi qua."},
ASC:{c:"Cách bạn xuất hiện trước người khác gắn liền với {Y}; mọi người dễ nhận ra sự thay đổi này ở bạn.",s:"{Y} hòa hợp với hình ảnh và cách bạn hành xử, nên mọi việc trôi chảy hơn.",h:"Có độ vênh giữa cách bạn thể hiện và {Y}; bạn được thúc để điều chỉnh."},
MC:{c:"{Y} gắn với sự nghiệp và định hướng sống; giai đoạn này hay có thay đổi về công việc hoặc vị trí.",s:"{Y} hỗ trợ mục tiêu nghề nghiệp của bạn.",h:"{Y} và mục tiêu nghề nghiệp kéo về hai phía; cần sắp xếp lại ưu tiên."}},
minor:"Đây là góc phụ nên ảnh hưởng nhẹ: {Y} cần vài điều chỉnh nhỏ.",
retro:{toR:"đã đổi sang nghịch hành trong lá số tiến trình. Chủ đề của hành tinh này quay vào bên trong: bạn xem lại, làm lại và tìm cách riêng thay vì làm theo lối cũ.",toD:"đã đổi sang đi thuận trong lá số tiến trình. Những gì trước đây bạn giữ trong lòng hoặc làm chậm ở chủ đề này giờ dễ được thể hiện ra ngoài."}
};
// Solar return (lá số năm): Mặt Trời trở về đúng vị trí gốc mỗi năm. Các đoạn mô tả xu hướng của năm, không phải định mệnh.
LG.sr={
// Cung Mọc của năm theo cung
asc:[
"Năm này bạn bước vào mọi việc nhanh và thẳng hơn thường lệ. Người khác thấy bạn chủ động, đôi khi nóng vội; đây là năm hợp để khởi đầu điều mới và tự đứng ra làm.",
"Năm của nhịp chậm mà chắc. Bạn muốn ổn định, chăm lo cơ thể, tiền bạc và những thứ có giá trị lâu dài; thay đổi đến từ từ nhưng bền.",
"Năm bận rộn với tin tức, trao đổi, đi lại ngắn và học điều mới. Bạn linh hoạt, tò mò hơn, nhưng dễ tản mát nếu ôm nhiều việc cùng lúc.",
"Năm hướng về nhà, gia đình và cảm giác an toàn. Bạn nhạy cảm hơn, muốn chăm sóc và được chăm sóc; chuyện nhà cửa hoặc người thân dễ chiếm nhiều thời gian.",
"Năm bạn muốn được nhìn thấy. Sự tự tin, sáng tạo và mong muốn thể hiện mình nổi lên; hợp để nhận vai trò dẫn dắt hoặc làm điều mang dấu ấn riêng.",
"Năm của sắp xếp và hoàn thiện. Bạn để ý chi tiết, thói quen, công việc hằng ngày và sức khỏe; hợp để sửa những gì chưa ổn, chỉ cần đừng quá khắt khe với mình.",
"Năm xoay quanh các mối quan hệ và sự cân bằng. Bạn cởi mở, khéo léo hơn và dễ làm việc cùng người khác; quyết định về hợp tác hoặc tình cảm trở nên quan trọng.",
"Năm có chiều sâu và cường độ cao. Bạn muốn đi đến tận gốc vấn đề và buông điều đã cũ; chuyện tiền chung, lòng tin và sự thân mật có thể được thử thách rồi làm mới.",
"Năm mở rộng tầm nhìn: học tập, đi xa, gặp người từ nơi khác hoặc tìm ý nghĩa mới. Bạn lạc quan và muốn tự do hơn, chỉ cần để ý đừng hứa quá sức.",
"Năm nghiêm túc và có mục tiêu. Bạn nhận thêm trách nhiệm, làm việc bền bỉ và được đánh giá qua kết quả; thành quả đến chậm nhưng chắc.",
"Năm bạn muốn làm theo cách riêng. Ý tưởng mới, bạn bè, cộng đồng và nhu cầu độc lập nổi lên; cách bạn sống hoặc làm việc có thể đổi khác bất ngờ.",
"Năm mềm mại và giàu cảm xúc. Trực giác, lòng trắc ẩn và nhu cầu nghỉ ngơi tăng lên; hợp cho sáng tạo và chữa lành, nhưng cần ranh giới rõ để không bị cuốn theo người khác."],
// Mặt Trời của năm theo nhà (của lá số năm)
sun:[
"Trọng tâm của năm là chính bạn: hình ảnh, sức khỏe và hướng đi cá nhân. Đây thường là năm mở đầu một chu kỳ mới, và bạn có nhiều quyền tự quyết hơn.",
"Trọng tâm của năm là tiền bạc, tài sản và giá trị bản thân. Bạn dồn sức vào việc kiếm, giữ và dùng nguồn lực của mình một cách có chủ đích.",
"Trọng tâm của năm là học tập, giao tiếp, viết lách và môi trường quanh bạn. Anh chị em, hàng xóm và những chuyến đi ngắn có thể đóng vai trò lớn.",
"Trọng tâm của năm là nhà cửa, gia đình và gốc rễ. Có thể có chuyện chuyển nhà, sửa nhà hoặc dành nhiều thời gian hơn cho người thân; năm hợp để củng cố nền móng.",
"Trọng tâm của năm là niềm vui, sáng tạo, tình yêu và con cái. Bạn được mời sống vui hơn, thể hiện mình và làm điều khiến bạn hứng khởi.",
"Trọng tâm của năm là công việc hằng ngày, thói quen và sức khỏe. Năm hợp để sắp xếp lại nếp sinh hoạt, nâng tay nghề và chăm sóc cơ thể.",
"Trọng tâm của năm là các mối quan hệ một đối một: hôn nhân, đối tác, khách hàng. Người khác đóng vai trò lớn trong những gì xảy ra với bạn năm nay.",
"Trọng tâm của năm là chiều sâu: tiền chung, nợ, đầu tư, sự thân mật và những thay đổi bên trong. Có điều cần buông để có chỗ cho điều mới.",
"Trọng tâm của năm là mở rộng: học cao, đi xa, luật pháp, niềm tin hoặc xuất bản. Bạn muốn hiểu thế giới rộng hơn và tìm ý nghĩa cho hướng đi của mình.",
"Trọng tâm của năm là sự nghiệp và vị trí của bạn trong xã hội. Bạn được nhìn thấy nhiều hơn, có thể nhận vai trò mới hoặc đạt một mốc quan trọng.",
"Trọng tâm của năm là bạn bè, mạng lưới, các nhóm và mục tiêu dài hạn. Làm việc cùng người khác và tham gia cộng đồng mang lại cơ hội.",
"Trọng tâm của năm là nội tâm: nghỉ ngơi, nhìn lại và khép lại một chu kỳ. Nhiều việc diễn ra lặng lẽ phía sau; năm hợp để chữa lành và chuẩn bị cho bước tiếp theo."],
// Mặt Trăng của năm theo nhà (của lá số năm)
moon:[
"Cảm xúc của bạn năm nay dễ lộ ra ngoài; bạn nhạy với cơ thể và tâm trạng của chính mình, và cách bạn xuất hiện có thể đổi khác nhiều lần.",
"Cảm giác an toàn năm nay gắn với tiền bạc và những gì bạn có; thu chi có thể lên xuống, nên bạn muốn có một khoản dự phòng.",
"Đầu óc bận rộn, nhiều trao đổi và đi lại; bạn cần trò chuyện để thấy nhẹ lòng.",
"Nhu cầu cảm xúc hướng về nhà và gia đình; bạn muốn có một nơi yên ổn, và chuyện người thân dễ chạm đến bạn.",
"Bạn cần niềm vui, sáng tạo và tình cảm để thấy đủ đầy; chuyện yêu đương hoặc con cái mang nhiều cảm xúc.",
"Tâm trạng gắn với công việc hằng ngày và sức khỏe; khi nếp sinh hoạt ổn, bạn thấy ổn.",
"Bạn cần người đồng hành; các mối quan hệ gần gũi mang nhiều cảm xúc, và bạn dễ phản ứng theo người khác.",
"Cảm xúc sâu và mãnh liệt hơn; năm có thể chạm đến chuyện thân mật, tiền chung hoặc những điều bạn thường giữ kín.",
"Bạn muốn đi xa hoặc học điều mới để thấy mình đang lớn lên; tâm hồn cần một chân trời rộng.",
"Cảm xúc gắn với công việc và danh tiếng; bạn được chú ý nhiều hơn, và vai trò của bạn có thể thay đổi.",
"Bạn tìm sự ấm áp nơi bạn bè và các nhóm; mối quen biết mới dễ đến, và kế hoạch tương lai làm bạn hứng thú.",
"Bạn cần nhiều thời gian ở một mình hơn; cảm xúc khó gọi tên, hợp để nghỉ ngơi, viết nhật ký hoặc tìm sự yên tĩnh."],
// Hành tinh nằm sát một góc (ASC, DSC, MC, IC) của lá số năm: nổi bật trong năm
ang:{
Sun:"năm bạn nổi bật hơn, được chú ý và có nhiều sức để tự quyết.",
Moon:"năm nhiều cảm xúc và thay đổi; chuyện gia đình hoặc đời sống riêng nổi lên.",
Mercury:"năm của trao đổi, học tập, giấy tờ và đi lại; đầu óc làm việc liên tục.",
Venus:"năm thuận cho tình cảm, quan hệ, nghệ thuật và những điều dễ chịu.",
Mars:"năm nhiều năng lượng và hành động, nhưng cũng dễ va chạm hoặc vội vàng; nên để ý an toàn và sức khỏe.",
Jupiter:"năm mở rộng, có cơ hội và người giúp đỡ; chỉ cần tránh ôm đồm.",
Saturn:"năm của trách nhiệm và thử thách; làm việc bền bỉ thường được ghi nhận dần, dù có lúc thấy nặng nề.",
Uranus:"năm có thay đổi bất ngờ, bạn muốn tự do và thử điều mới.",
Neptune:"năm giàu cảm hứng nhưng dễ mơ hồ; nên kiểm tra kỹ thông tin và giữ ranh giới.",
Pluto:"năm của biến đổi sâu: có thứ kết thúc để thứ khác bắt đầu.",
Chiron:"năm chạm đến vết thương cũ, cũng là dịp để chữa lành và giúp người khác."},
angName:{asc:"Cung Mọc",dsc:"Điểm Lặn",mc:"Thiên Đỉnh",ic:"Thiên Để"},
angWhere:{asc:"bản thân và cách bạn bắt đầu mọi việc",dsc:"các mối quan hệ và đối tác",mc:"sự nghiệp và hình ảnh xã hội",ic:"nhà cửa và gia đình"},
// Góc giữa lá số năm và lá số gốc, theo nhóm góc
cross:{c:"Hai chủ đề hòa vào nhau và được nhấn mạnh trong năm.",s:"Mối nối này thường thuận, dễ tận dụng.",h:"Mối nối này tạo áp lực, buộc bạn điều chỉnh, nhưng cũng thúc bạn hành động.",m:"Ảnh hưởng nhẹ, chỉ cần điều chỉnh nhỏ."}
};
LG.sr.asc=LG.sr.asc.map(function(t,i){return t+' '+["Hãy dành năng lượng cho một việc bạn thật sự muốn bắt đầu thay vì rải đều, và nghỉ đủ để sự hăng hái không biến thành cáu gắt.", "Hãy ưu tiên giấc ngủ, ăn uống và một kế hoạch tài chính dài hơi; tránh cứng nhắc khi hoàn cảnh cần linh hoạt.", "Ghi chép và chọn ra hai ba việc chính thường giúp bạn giữ được trọng tâm; các cuộc trò chuyện năm nay có thể mở ra cơ hội bất ngờ.", "Hãy dành thời gian cho người thân và không gian sống của mình, đồng thời học cách nói ra nhu cầu thay vì giữ trong lòng.", "Hãy chọn một dự án để mình tỏa sáng và làm đến nơi đến chốn; chia sẻ sự ghi nhận với người cùng làm thường giữ được thiện cảm.", "Hãy lập danh sách và những thói quen nhỏ có thể duy trì; nhớ rằng đủ tốt đôi khi đã là tốt, và cơ thể cũng cần được nghỉ ngơi.", "Hãy cân nhắc kỹ trước khi cam kết với ai, và nói rõ mong muốn của mình thay vì chỉ chiều theo người khác.", "Hãy chọn những mối quan hệ và công việc đáng để dốc lòng, nói thật điều mình cảm nhận, và tránh kiểm soát hoặc nghi ngờ quá mức.", "Hãy biến sự hào hứng thành một kế hoạch cụ thể, chẳng hạn một khóa học hay một chuyến đi, và kiểm tra lại cam kết trước khi nhận thêm.", "Hãy đặt mục tiêu theo từng quý và chừa thời gian nghỉ; nhờ người khác giúp không làm bạn kém đáng tin.", "Hãy thử nghiệm điều mới ở quy mô nhỏ trước khi thay đổi lớn, và giữ liên lạc với người thân để sự độc lập không thành xa cách.", "Hãy dành thời gian yên tĩnh mỗi ngày, ghi lại giấc mơ hay ý tưởng, và hạn chế gánh cảm xúc của người khác."][i];});
LG.sr.sun=LG.sr.sun.map(function(t,i){return t+' '+["Hãy chọn một hướng đi cho mình và bắt đầu sớm trong năm; những quyết định về ngoại hình, sức khỏe hay lối sống thường có hiệu quả lâu dài.", "Hãy làm ngân sách rõ ràng và để ý những thứ bạn thật sự coi trọng; thu nhập tăng nhờ kỹ năng và sự bền bỉ hơn là may rủi.", "Học nhanh, viết, nói và kết nối đều có đà; đây là thời điểm hợp để xuất bản, mở một khóa học ngắn hoặc cải thiện quan hệ với người thân gần.", "Hãy đầu tư cho không gian sống và các mối quan hệ gia đình; những vấn đề cũ từ gốc rễ có thể được nhìn lại và giải quyết.", "Hãy dành chỗ cho sở thích và người bạn thương; một dự án sáng tạo bắt đầu trong năm có thể mang lại niềm vui lâu dài.", "Hãy xây một nếp làm việc và chăm sóc sức khỏe bền; khám sức khỏe định kỳ và học thêm kỹ năng nghề đều đáng làm.", "Các cuộc trò chuyện nghiêm túc về hợp tác hay cam kết đáng được ưu tiên; chọn người hợp với mình quan trọng hơn chọn nhanh.", "Hãy rà soát nợ, bảo hiểm, tài sản chung và những điều bạn đang bám giữ; buông đúng chỗ thường giúp năm sau nhẹ hơn.", "Hãy lên kế hoạch cho một khóa học, chuyến đi hoặc dự án mở rộng, và hỏi ý kiến người có kinh nghiệm để tìm hướng đi.", "Hãy đặt mục tiêu nghề nghiệp rõ ràng và chuẩn bị tốt cho cơ hội; danh tiếng được giữ bằng việc làm đến nơi đến chốn.", "Hãy tham gia nhóm có cùng mục tiêu và mở rộng mạng lưới; chọn người đồng hành lâu dài hơn là nhiều mối quen.", "Hãy dành thời gian cho nghỉ ngơi, chữa lành và nghĩ về chu kỳ sắp tới; đừng ép bản thân bắt đầu quá nhiều việc mới."][i];});
LG.sr.moon=LG.sr.moon.map(function(t,i){return t+' '+["Hãy để ý tâm trạng của mình trước khi phản ứng, và chọn những thói quen giúp bạn giữ nhịp.", "Thói quen chi tiêu theo cảm xúc cần được để ý; một quỹ dự phòng thường giúp bạn yên tâm hơn.", "Nhắn tin hay trao đổi với người thân quen giúp bạn nhẹ lòng; tránh nói điều gì đó vì nóng vội.", "Hãy giữ nhà cửa gọn gàng, ấm áp và dành thời gian cho người thân; đây là nguồn bình yên chính của bạn trong năm.", "Hãy cho mình thời gian vui chơi và làm điều mình thích; tình cảm được bày tỏ thẳng thắn thường được đáp lại.", "Hãy giữ giờ giấc ăn ngủ đều đặn; căng thẳng công việc thường dịu hơn khi bạn có nhịp sống ổn định.", "Hãy nói ra điều mình cần trong quan hệ, và tránh để cảm xúc của người khác trở thành cảm xúc của bạn.", "Hãy cho mình không gian để nói về điều sâu kín, nếu cần thì với người đáng tin hoặc chuyên gia; tiền chung nên được bàn bạc rõ ràng.", "Học hỏi hoặc đi xa giúp bạn đổi không khí; nên mở lòng với quan điểm mới mà không vội kết luận.", "Hãy cân bằng giữa công việc và đời sống riêng để không kiệt sức; sự công nhận từ người khác thường giúp bạn có động lực.", "Hãy dành thời gian cho bạn bè hợp với mình; tham gia một nhóm sinh hoạt giúp bạn bớt cô đơn.", "Hãy dành thời gian một mình để nạp lại năng lượng; viết, thiền hoặc đi dạo có thể giúp bạn gọi tên cảm xúc."][i];});
// Synastry: góc chéo giữa hai lá số. {P} = người có thiên thể đứng trước trong khóa, {Q} = người có thiên thể đứng sau.
// c = hợp, s = hài hòa (tam hợp, lục hợp), h = căng (vuông, xung)
LG.syn={};
LG.syn.pair={
"Sun|Sun":{c:"Hai người có bản ngã cùng màu sắc nên dễ hiểu mục tiêu của nhau. Đôi khi giống nhau quá, cả hai cùng muốn làm trung tâm.",s:"Hai cách sống hỗ trợ nhau: {P} và {Q} tôn trọng mục tiêu của nhau mà không cần cố gắng nhiều.",h:"Hai ý chí mạnh đi theo hai hướng, dễ giành vai trò dẫn dắt. Khi chia rõ việc của ai, sự khác biệt lại bổ sung cho nhau."},
"Sun|Moon":{c:"Một dấu hiệu gắn kết kinh điển: {P} soi sáng và định hướng, {Q} đáp lại bằng cảm xúc và sự chăm sóc. Hai người dễ có cảm giác thuộc về nhau.",s:"Ý chí của {P} và cảm xúc của {Q} hòa nhịp, nên sống chung hay làm việc chung thường thoải mái, ít phải giải thích.",h:"Điều {P} muốn và điều {Q} cần có lúc lệch nhau: {Q} dễ thấy cảm xúc bị bỏ qua, còn {P} thấy bị cản. Nói thẳng nhu cầu giúp hai người gặp nhau ở giữa."},
"Sun|Mercury":{c:"{Q} hiểu và nói ra được những gì {P} hướng tới; trò chuyện giữa hai người thường sôi nổi, nhiều ý tưởng.",s:"Lời nói của {Q} khích lệ {P}, còn {P} cho {Q} thêm tự tin vào suy nghĩ của mình. Hợp để cùng học, cùng lên kế hoạch.",h:"{Q} dễ góp ý đúng chỗ {P} nhạy cảm, nên tranh luận có thể thành va chạm cái tôi. Nghe trọn ý trước khi đáp giúp rất nhiều."},
"Sun|Venus":{c:"{Q} thấy {P} đáng mến và muốn làm {P} vui; {P} khiến {Q} thấy được trân trọng. Góc này dễ nảy sinh thiện cảm và sự ấm áp.",s:"Tình cảm của {Q} và cá tính của {P} hợp nhau, nên hai người dễ chịu khi ở cạnh nhau và cùng thích những niềm vui giống nhau.",h:"Có sức hút, nhưng gu và cách thể hiện tình cảm khác nhau: {Q} có thể thấy {P} chưa để ý đến mình đủ. Những cử chỉ nhỏ, đúng ý người kia làm dịu góc này."},
"Sun|Mars":{c:"Năng lượng mạnh: {Q} thúc {P} hành động, {P} tiếp lửa cho {Q}. Rất hợp để cùng làm việc lớn, nhưng dễ cạnh tranh hoặc nóng nảy.",s:"{Q} ủng hộ mục tiêu của {P} bằng hành động cụ thể; hai người làm việc chung nhanh và quyết đoán.",h:"Hai người dễ khiêu khích nhau: {Q} có thể thấy {P} áp đặt, {P} thấy {Q} hiếu thắng. Vận động, thể thao hay một mục tiêu chung giúp xả bớt sức nóng."},
"Sun|Jupiter":{c:"{Q} tin tưởng và cổ vũ {P}, giúp {P} thấy mình lớn hơn; {P} mang lại cho {Q} niềm vui và cảm hứng. Một góc hào phóng, lạc quan.",s:"Hai người khiến nhau rộng lượng và lạc quan hơn; hợp để cùng đi xa, cùng học hoặc làm ăn.",h:"Hứng khởi nhưng dễ quá đà: hai người có thể hứa nhiều, tiêu nhiều, hoặc khuyên nhau theo kiểu áp đặt niềm tin. Nên giữ chân trên mặt đất."},
"Sun|Saturn":{c:"{Q} mang lại sự ổn định, trách nhiệm và cả kỳ vọng cho {P}. Mối quan hệ có tính bền lâu, nhưng {P} có lúc thấy bị đánh giá hay kiềm chế.",s:"{Q} giúp {P} xây nền tảng chắc chắn, {P} giúp {Q} bớt nặng nề. Góc này hỗ trợ các cam kết lâu dài.",h:"{Q} dễ thành người phán xét hoặc kìm hãm {P}, còn {P} có thể khiến {Q} thấy bất an. Ghi nhận công sức của nhau thay vì chỉ ra thiếu sót là chìa khóa."},
"Moon|Moon":{c:"Hai người cảm nhận giống nhau, có cùng nhu cầu về sự an toàn và nếp sinh hoạt; ở bên nhau thấy như ở nhà.",s:"Nhịp cảm xúc của hai người hòa hợp, dễ an ủi nhau và sống chung thoải mái.",h:"Nhu cầu cảm xúc khác nhau: điều làm {P} yên lòng có thể khiến {Q} khó chịu. Nói ra mình cần gì tốt hơn chờ người kia đoán."},
"Moon|Mercury":{c:"{Q} nói đúng điều {P} đang cảm thấy, còn {P} khiến {Q} nói năng ân cần hơn. Hai người dễ tâm sự với nhau.",s:"Lời nói của {Q} giúp {P} bình tĩnh, còn {P} lắng nghe {Q} bằng cả trái tim. Giao tiếp hằng ngày dễ chịu.",h:"{Q} có thể quá lý trí khi {P} cần được thấu cảm, hoặc {P} phản ứng bằng cảm xúc khi {Q} chỉ muốn bàn chuyện. Hỏi trước người kia cần lời khuyên hay cần được nghe."},
"Moon|Venus":{c:"Một góc rất êm: {Q} thể hiện tình cảm đúng cách {P} cần, {P} khiến {Q} thấy được đón nhận. Dễ gắn bó và quan tâm nhau.",s:"Hai người dịu dàng với nhau, thích chăm sóc và tạo không gian dễ chịu cho nhau.",h:"Có tình cảm nhưng cách thể hiện lệch nhau, dễ có lúc chiều chuộng quá hoặc tủi thân. Nói rõ điều làm mình vui giúp nhiều."},
"Moon|Mars":{c:"Sức hút và cảm xúc mạnh: {Q} làm {P} xúc động, vừa hứng khởi vừa dễ bị tổn thương. Khi bất đồng cần sự nhẹ nhàng.",s:"{Q} bảo vệ và tiếp sức cho {P}, {P} giúp {Q} hành động có tâm hơn. Việc nhà, việc chung làm khá ăn ý.",h:"{Q} dễ chạm vào chỗ nhạy cảm của {P}, còn {P} phản ứng mạnh khiến {Q} nóng lên. Chuyện nhỏ nên được bàn khi cả hai đã bình tĩnh."},
"Moon|Jupiter":{c:"{Q} mang lại cho {P} cảm giác được bao dung, yên tâm và lạc quan; ở cạnh nhau hai người thấy rộng lòng hơn.",s:"Hai người khích lệ, che chở nhau; hợp để xây tổ ấm hoặc cùng làm những việc tốt.",h:"{Q} có thể hào phóng quá mức hoặc hứa nhiều hơn làm được, khiến {P} lúc vui lúc hụt hẫng. Giữ kỳ vọng vừa phải."},
"Moon|Saturn":{c:"{Q} cho {P} sự ổn định và trách nhiệm, nhưng {P} có lúc thấy cảm xúc của mình bị xem nhẹ. Góc này hay gắn với cam kết nghiêm túc, lâu dài.",s:"{Q} là chỗ dựa vững vàng cho {P}, {P} giúp {Q} mềm mại hơn. Mối quan hệ chín chắn, đáng tin.",h:"{Q} có thể lạnh lùng hoặc khắt khe đúng lúc {P} cần ấm áp, khiến {P} thấy cô đơn ngay cả khi ở cạnh nhau. Sự quan tâm đều đặn, cụ thể giúp hóa giải."},
"Mercury|Mercury":{c:"Hai người nghĩ giống nhau, nói chuyện không biết chán và dễ hiểu ý nhau.",s:"Cách suy nghĩ của hai người bổ sung cho nhau; dễ thỏa thuận và cùng lên kế hoạch.",h:"Hai cách nghĩ khác nhau nên dễ hiểu lầm hoặc tranh luận kéo dài. Nhắc lại ý người kia trước khi phản bác giúp bớt hiểu lầm."},
"Mercury|Venus":{c:"{P} nói những lời làm {Q} vui, {Q} khiến {P} diễn đạt nhẹ nhàng hơn. Hai người có nhiều chuyện để nói về sở thích và cái đẹp.",s:"Trò chuyện giữa hai người dễ chịu, lịch sự và ấm áp; hợp để cùng sáng tạo hay bàn chuyện chung.",h:"{P} có thể nói thẳng đến mức làm {Q} chạnh lòng, hoặc {Q} né nói thật để giữ hòa khí. Cần cả sự thật lẫn sự tế nhị."},
"Mercury|Mars":{c:"Trao đổi nhanh và mạnh: {Q} thúc {P} nói ra và quyết ngay. Hợp để làm việc, nhưng dễ to tiếng.",s:"Ý tưởng của {P} và sức làm của {Q} ăn khớp; hai người biến bàn bạc thành hành động nhanh.",h:"Lời qua tiếng lại dễ thành tranh cãi: {Q} có thể thấy {P} nói nhiều làm ít, {P} thấy {Q} nóng vội. Tranh luận về việc, đừng nhắm vào người."},
"Mercury|Jupiter":{c:"{Q} mở rộng tầm nhìn cho {P}, {P} giúp {Q} biến ý lớn thành lời cụ thể. Hai người học hỏi nhau nhiều.",s:"Hai người hợp để cùng học, đi xa, bàn về cách sống; trò chuyện dễ đem lại hy vọng.",h:"{Q} có thể nói quá hoặc giảng giải, còn {P} sa vào chi tiết. Dễ hứa hẹn nhiều hơn khả năng làm."},
"Mercury|Saturn":{c:"{Q} khiến {P} suy nghĩ cẩn thận, nghiêm túc hơn; trò chuyện có chiều sâu nhưng {P} có thể thấy bị bắt bẻ.",s:"{Q} giúp ý tưởng của {P} thành kế hoạch thực tế; hai người làm việc trí óc chung rất ổn định.",h:"{Q} dễ nghi ngờ hoặc chê ý của {P}, khiến {P} ngại nói. Khen trước, góp ý sau là cách làm việc tốt cho cặp này."},
"Venus|Venus":{c:"Hai người có cùng gu thẩm mỹ, cùng cách yêu thương; dễ thích nhau và thích cùng những thứ.",s:"Sở thích và cách thể hiện tình cảm hòa hợp; hai người dễ chiều nhau và tận hưởng cùng nhau.",h:"Mỗi người có cách yêu và cách tiêu tiền khác nhau, dễ thấy người kia không hợp gu. Tôn trọng sở thích riêng giúp giữ hòa khí."},
"Venus|Mars":{c:"Một trong những góc hấp dẫn nhất: sức hút lãng mạn và thể xác giữa {P} và {Q} rất rõ, hai người dễ bị nhau thu hút.",s:"Sự lãng mạn và đam mê hòa quyện tự nhiên; hai người biết cách làm nhau vui và hứng khởi.",h:"Sức hút mạnh nhưng có độ căng: một người muốn nhanh, một người muốn từ tốn, nên vừa hấp dẫn vừa dễ va chạm."},
"Venus|Jupiter":{c:"Hai người làm nhau vui và hào phóng với nhau; góc này mang lại sự ấm áp, rộng lượng và thường cả cơ hội chung.",s:"{Q} trân trọng và nâng đỡ tình cảm của {P}; hai người thích tận hưởng, du lịch, chia sẻ niềm vui.",h:"Vui vẻ nhưng dễ nuông chiều nhau quá mức, ăn tiêu thoải mái. Cần giới hạn để niềm vui không thành gánh nặng."},
"Venus|Saturn":{c:"Tình cảm nghiêm túc và bền: {Q} muốn cam kết, {P} mang lại sự dịu dàng. Có lúc {P} thấy tình cảm bị kìm nén hoặc tính toán.",s:"{Q} giúp tình cảm của {P} vững chắc, chung thủy; mối quan hệ lớn lên theo thời gian.",h:"{Q} có thể dè dặt hay chê trách đúng lúc {P} cần được yêu, khiến {P} thấy mình chưa đủ tốt. Nói ra sự trân trọng thành lời giúp nhiều."},
"Mars|Mars":{c:"Hai người cùng nhịp hành động, cùng hăng hái; vừa là đồng đội mạnh vừa dễ thành đối thủ.",s:"Năng lượng của hai người bổ sung cho nhau; cùng làm việc, chơi thể thao rất ăn ý.",h:"Hai cách hành động va nhau, dễ cạnh tranh và nổi nóng. Nên phân rõ việc ai làm, làm theo cách của ai."},
"Mars|Jupiter":{c:"{Q} cổ vũ để {P} dám làm lớn; cùng nhau hai người có nhiều sức đẩy và tinh thần phiêu lưu.",s:"Hành động của {P} được {Q} định hướng và nâng đỡ; hợp để cùng kinh doanh, du lịch, chơi thể thao.",h:"Hai người dễ khiến nhau liều lĩnh hoặc làm quá sức. Một kế hoạch rõ ràng giúp giữ nhiệt huyết đúng hướng."},
"Mars|Saturn":{c:"{Q} kiểm soát hoặc làm chậm sức đẩy của {P}; có thể thành sự rèn luyện kiên trì, cũng có thể thành bức bối.",s:"{Q} giúp {P} hành động có kỷ luật và bền bỉ; hai người làm việc chung hiệu quả về lâu dài.",h:"Một góc căng hay gặp: {P} thấy bị cản trở, {Q} thấy {P} liều lĩnh. Dễ thành mâu thuẫn âm ỉ nếu không nói ra."},
"Jupiter|Jupiter":{c:"Hai người có cùng niềm tin, cùng cách nhìn đời; dễ đồng hành trong học tập, tín ngưỡng hay lý tưởng.",s:"Niềm tin và cách nhìn đời của hai người hỗ trợ nhau, khiến cả hai lạc quan hơn.",h:"Hai người khác nhau về niềm tin hoặc cách mở rộng cuộc sống; cần tôn trọng quan điểm của nhau."},
"Jupiter|Saturn":{c:"Một người mở rộng, một người giữ khuôn khổ; cùng nhau hai người cân bằng giữa hy vọng và thực tế, rất hợp làm ăn lâu dài.",s:"Tầm nhìn của {P} và sự kiên trì của {Q} bổ sung cho nhau; hợp với kế hoạch lớn, dài hạn.",h:"{P} thấy {Q} bi quan, {Q} thấy {P} viển vông. Cần thống nhất giữa mơ ước và giới hạn."},
"Saturn|Saturn":{c:"Hai người cùng thế hệ hoặc có cùng kiểu trách nhiệm, hiểu những áp lực của nhau.",s:"Cách hai người xây dựng cuộc sống ăn khớp; hợp với cam kết và mục tiêu dài hạn.",h:"Nỗi lo và cách gánh trách nhiệm của hai người khác nhau; dễ đổ việc cho nhau khi gặp khó."}};
// Chức năng của từng điểm, nói ở ngôi thứ ba (dùng với "của {Q}")
LG.syn.fn={Sun:"bản ngã và mục tiêu sống",Moon:"cảm xúc và nhu cầu an toàn",Mercury:"cách suy nghĩ và trò chuyện",Venus:"tình cảm và gu thẩm mỹ",Mars:"cách hành động và ham muốn",Jupiter:"niềm tin và sự lạc quan",Saturn:"trách nhiệm và nỗi lo",Uranus:"nhu cầu tự do",Neptune:"ước mơ và sự nhạy cảm",Pluto:"sức mạnh nội tâm",Chiron:"vết thương cũ",Node:"hướng phát triển",Lilith:"phần bản năng giấu kín",ASC:"cách thể hiện bên ngoài và ấn tượng đầu tiên",MC:"sự nghiệp và hình ảnh xã hội"};
// Khi một thiên thể "tác động" lên điểm của người kia. {P} = người có thiên thể tác động, {Q} = người được chạm, {X} = chức năng được chạm
LG.syn.act={
Sun:{c:"{P} làm nổi bật {X} của {Q}; {Q} thấy mình được nhìn nhận và có thêm sức sống.",s:"{P} khích lệ {X} của {Q} một cách tự nhiên.",h:"Cái tôi của {P} có lúc lấn át {X} của {Q}; nên chừa chỗ cho người kia."},
Moon:{c:"{P} phản ứng bằng cảm xúc với {X} của {Q}, tạo sự gần gũi và quen thuộc.",s:"{P} quan tâm, nâng niu {X} của {Q}.",h:"Cảm xúc của {P} dễ dao động trước {X} của {Q}, đôi khi thành nhạy cảm quá mức."},
Mercury:{c:"{P} hiểu và nói được về {X} của {Q}; hai người trao đổi qua lại nhiều.",s:"Lời nói của {P} giúp {Q} thấy rõ {X} của mình.",h:"Lời nói của {P} dễ chạm không đúng lúc vào {X} của {Q}; cần tế nhị."},
Venus:{c:"{P} thấy {X} của {Q} hấp dẫn và đáng yêu; góc này tạo thiện cảm.",s:"{P} mang sự dịu dàng, dễ chịu đến {X} của {Q}.",h:"Có sự quý mến, nhưng gu của {P} và {X} của {Q} không hẳn khớp; cần dung hòa."},
Mars:{c:"{P} tiếp năng lượng mạnh vào {X} của {Q}: hứng khởi, có khi nóng.",s:"{P} thúc đẩy {X} của {Q} theo hướng tích cực, giúp {Q} dám hành động.",h:"{P} dễ khiêu khích hoặc gây áp lực lên {X} của {Q}; dễ xảy ra va chạm."},
Jupiter:{c:"{P} mở rộng và cổ vũ {X} của {Q}; {Q} thấy mình được tin tưởng.",s:"{P} mang sự hào phóng và cởi mở đến {X} của {Q}.",h:"{P} có thể khuếch đại {X} của {Q} quá mức, khiến kỳ vọng vượt thực tế."},
Saturn:{c:"{P} mang sự nghiêm túc và trách nhiệm đến {X} của {Q}; bền nhưng có thể nặng nề.",s:"{P} giúp {X} của {Q} vững vàng, có nề nếp.",h:"{P} dễ thành áp lực hay sự kìm hãm với {X} của {Q}; cần ghi nhận nhau nhiều hơn."},
Uranus:{c:"{P} mang đến điều bất ngờ, mới lạ cho {X} của {Q}; hấp dẫn nhưng khó đoán.",s:"{P} khuyến khích {X} của {Q} đổi mới và tự do hơn.",h:"{P} có thể làm xáo trộn {X} của {Q}; mối quan hệ cần khoảng trống và sự linh hoạt."},
Neptune:{c:"{P} gợi lên sự mơ mộng, lý tưởng hóa quanh {X} của {Q}; lãng mạn nhưng dễ nhìn nhau qua lớp kính màu hồng.",s:"{P} mang sự cảm thông, trực giác và chất thơ đến {X} của {Q}.",h:"Dễ có hiểu lầm hoặc kỳ vọng ảo giữa {P} và {X} của {Q}; nên nói rõ và kiểm chứng."},
Pluto:{c:"{P} tác động sâu đến {X} của {Q}: cuốn hút mạnh, có thể thành biến đổi lớn hoặc thành kiểm soát.",s:"{P} giúp {X} của {Q} mạnh mẽ và sâu sắc hơn.",h:"Có thể có giằng co quyền lực quanh {X} của {Q}; cần tôn trọng ranh giới của nhau."},
Chiron:{c:"{P} chạm vào {X} của {Q} ở chỗ dễ đau, nhưng cũng có thể giúp chữa lành.",s:"{P} hiểu và xoa dịu {X} của {Q}.",h:"{P} có thể vô tình khơi lại nỗi đau quanh {X} của {Q}; cần sự dịu dàng."},
Node:{c:"Hai người dễ có cảm giác gặp nhau vì một lý do: {X} của {Q} gắn với hướng phát triển của {P}.",s:"{X} của {Q} hỗ trợ con đường phát triển của {P}.",h:"{X} của {Q} có thể kéo {P} lệch khỏi hướng mình muốn đi, hoặc buộc {P} phải chọn."},
Lilith:{c:"{P} khơi dậy phần bản năng, sức hút khó cưỡng quanh {X} của {Q}; mạnh nhưng có thể gây bất an.",s:"{P} giúp {Q} thoải mái hơn với {X} của mình.",h:"Vừa thu hút vừa khó chịu quanh {X} của {Q}; dễ nảy sinh ghen tuông hay thử thách."}};
// Hai góc trục (ASC, MC) với nhau
LG.syn.ang={c:"{A} của {P} trùng với {B} của {Q}: hai người dễ thấy quen thuộc, như nhìn thế giới từ cùng một hướng.",s:"{A} của {P} và {B} của {Q} hỗ trợ nhau: cách hai người đối diện với cuộc sống ăn khớp.",h:"{A} của {P} và {B} của {Q} ở thế căng: hai người hướng về những mục tiêu khác nhau và cần dung hòa."};
// Góc phụ
LG.syn.minor={quinc:"{A} của {P} và {B} của {Q} khó hiểu nhau, như nói hai ngôn ngữ khác nhau; hai người phải điều chỉnh liên tục.",x:"Một kết nối nhỏ giữa {A} của {P} và {B} của {Q}; thường chỉ thấy rõ khi hai người ở cạnh nhau lâu."};
// Thiên thể của {P} rơi vào nhà của {Q}. {M} = tên thiên thể, {X} = chức năng
LG.syn.house=[
"Nhà 1 là bản thân và vẻ ngoài: {Q} cảm nhận {X} của {P} ngay lập tức, như thể {P} ảnh hưởng đến cách {Q} nhìn chính mình.",
"Nhà 2 là tiền bạc và giá trị: {X} của {P} chạm đến cảm giác an toàn vật chất và sự tự tin của {Q}; hai người có thể ảnh hưởng đến cách tiêu tiền của nhau.",
"Nhà 3 là giao tiếp hằng ngày: {X} của {P} hiện ra qua những cuộc trò chuyện, tin nhắn và chuyến đi ngắn cùng {Q}.",
"Nhà 4 là gia đình và nhà cửa: {Q} thấy {X} của {P} gần gũi như người nhà; vị trí này hay gắn với chuyện sống chung và cội nguồn.",
"Nhà 5 là niềm vui và tình yêu: {X} của {P} mang lại cho {Q} sự vui vẻ, lãng mạn và hứng khởi sáng tạo.",
"Nhà 6 là việc hằng ngày và sức khỏe: {X} của {P} thể hiện qua những việc thường ngày và thói quen chung với {Q}.",
"Nhà 7 là quan hệ đối tác: {Q} dễ xem {P} như một người bạn đời hay đối tác, và {X} của {P} là điều {Q} tìm ở người kia.",
"Nhà 8 là sự thân mật và chia sẻ sâu: {X} của {P} chạm đến những gì riêng tư, tài chính chung và những thay đổi sâu của {Q}; mạnh và khó làm ngơ.",
"Nhà 9 là niềm tin và chân trời mới: {P} mở rộng thế giới quan của {Q} qua {X} của mình; hợp để cùng học, cùng đi xa.",
"Nhà 10 là sự nghiệp và vị thế: {X} của {P} ảnh hưởng đến mục tiêu nghề nghiệp và hình ảnh xã hội của {Q}.",
"Nhà 11 là bạn bè và ước mơ: {P} gần với {Q} như một người bạn, {X} của {P} hỗ trợ những dự định dài hạn và nhóm bạn của {Q}.",
"Nhà 12 là thế giới nội tâm: {X} của {P} chạm vào phần kín đáo của {Q}, có thể rất gần gũi về tâm hồn nhưng khó gọi tên."];
// Thứ tự "tác động": thiên thể chậm hơn được xem là bên tác động
LG.syn.fn.Vertex="những cuộc gặp có dấu ấn khó quên";
LG.syn.rank={Vertex:0,ASC:0,MC:0,Sun:1,Moon:2,Mercury:3,Venus:4,Mars:5,Jupiter:6,Saturn:7,Lilith:8,Node:9,Chiron:10,Uranus:11,Neptune:12,Pluto:13};
LG.syn.order=["Sun","Moon","Mercury","Venus","Mars","Jupiter","Saturn"];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const SG=["Bạch Dương","Kim Ngưu","Song Tử","Cự Giải","Sư Tử","Xử Nữ","Thiên Bình","Bọ Cạp","Nhân Mã","Ma Kết","Bảo Bình","Song Ngư"];
const NAME={Sun:"Mặt Trời",Moon:"Mặt Trăng",Mercury:"Sao Thủy",Venus:"Sao Kim",Mars:"Sao Hỏa",Jupiter:"Sao Mộc",Saturn:"Sao Thổ",Uranus:"Sao Thiên Vương",Neptune:"Sao Hải Vương",Pluto:"Sao Diêm Vương",Chiron:"Chiron",Node:"La Hầu",SNode:"Kế Đô",Lilith:"Lilith",ASC:"Cung Mọc (ASC)",MC:"Thiên Đỉnh (MC)",Fortune:"Điểm May Mắn (Part of Fortune)",Vertex:"Vertex"};
const si=l=>Math.floor((((l%360)+360)%360)/30);
// Trả về các đoạn luận giải cho một điểm: [{h:tiêu đề, t:nội dung}]
function point(p){
  const s=si(p.lon),out=[],h=p.house;
  if(LG.sign[p.id])out.push({h:`Trong cung ${SG[s]}`,t:LG.sign[p.id][s]});
  else if(p.id==='SNode')out.push({h:`Trong cung ${SG[s]}`,t:`Kế Đô ${SG[s]} cho thấy những gì đã quen thuộc với bạn, gắn với ${LG.signQ[s]}. Đây là chỗ dựa sẵn có, nhưng nếu chỉ dựa vào nó, bạn dễ giậm chân tại chỗ; hãy dùng nó làm bệ đỡ để đi theo hướng của La Hầu.`});
  else if(p.id==='Fortune')out.push({h:`Trong cung ${SG[s]}`,t:`Điểm May Mắn ${SG[s]}: bạn dễ thấy nhẹ nhõm khi sống với ${LG.signQ[s]}.`});
  else if(p.id==='Vertex')out.push({h:'Vertex là gì',t:'Vertex là điểm phía tây của lá số, thường được gọi là điểm hẹn. Người xem chiêm tinh hay nhìn vào đây khi nói về những cuộc gặp và bước ngoặt có cảm giác như được sắp đặt, đến từ bên ngoài hơn là do mình chủ động. Đây là cách nhìn để suy ngẫm, còn chọn đi tiếp với ai vẫn là ở bạn.'},{h:`Trong cung ${SG[s]}`,t:`Người và chuyện để lại dấu ấn với bạn thường mang ${LG.signQ[s]}. Họ có thể khơi ra đúng phần đó trong bạn.`});
  if(p.kind!=='angle'&&h){
    if(LG.house[p.id])out.push({h:`Trong nhà ${h}`,t:LG.house[p.id][h-1]});
    else if(p.id==='SNode'){const o=(h+5)%12+1;out.push({h:`Trong nhà ${h}`,t:`Kế Đô nhà ${h}: ${LG.houseD[h-1]} là vùng quen thuộc, nơi bạn làm tốt mà không cần cố. Đừng ở mãi đây; La Hầu ở nhà ${o} chỉ hướng bạn được mời phát triển.`});}
    else if(p.id==='Vertex')out.push({h:`Trong nhà ${h}`,t:`Các cuộc gặp và bước ngoặt đáng nhớ dễ đến qua ${LG.vxH[h-1]}.`},{h:'Lưu ý',t:'Vertex đổi khoảng 1 độ chỉ sau vài phút, nên cần giờ sinh đúng. Giờ sinh chưa chắc thì đừng dựa nhiều vào điểm này.'});
    else if(p.id==='Fortune')out.push({h:`Trong nhà ${h}`,t:`Điểm May Mắn nhà ${h}: niềm vui dễ đến qua ${LG.houseD[h-1]}.`});
  }
  if(p.retro&&p.kind==='planet'&&LG.retro[p.id])out.push({h:'Nghịch hành',t:LG.retro[p.id]+(['Uranus','Neptune','Pluto'].includes(p.id)?' '+LG.retroNote:'')});
  return out;
}
// Luận giải một góc chiếu: {h, t, n} (n là các ghi chú phụ)
function aspect(a){
  const s=a.asp,T=LG.asp[s.k]||{t:s.vi,fam:'m',x:''};
  const pr=LG.pair[a.a+'|'+a.b]||LG.pair[a.b+'|'+a.a];
  const fa=LG.fn[a.a]||NAME[a.a],fb=LG.fn[a.b]||NAME[a.b];
  let t=(pr&&T.fam!=='m'&&pr[T.fam])?pr[T.fam]:T.x.replace('{A}',`“${fa}”`).replace('{B}',`“${fb}”`);
  const n=[];
  if(a.orb<1)n.push('Góc rất sát (orb dưới 1°), nên thường được cảm nhận rõ.');
  else if(a.orb>a.max*0.75)n.push('Orb khá rộng, nên ảnh hưởng nhẹ hơn.');
  if(a.applying===true)n.push('Góc đang tiến lại gần (applying), thường được xem là mạnh hơn góc đang tách.');
  return {h:`${NAME[a.a]||a.a} ${T.t.toLowerCase()} ${NAME[a.b]||a.b}`,t:cap(t),n};
}
// Transit: a = {t: id transit, n: id gốc, asp, orb, max, applying}, tp = điểm transit (để biết nghịch hành)
const FAM={conj:'c',tri:'s',sext:'s',sq:'h',opp:'h'};
function trAspect(a,tp){
  const T=LG.tr[a.t],f=FAM[a.asp.k]||'m',fn=LG.fn[a.n]||NAME[a.n];
  const t=`${NAME[a.t]} đang ${LG.trVerb[f]} ${NAME[a.n]} gốc, chạm vào ${fn} của bạn. ${T?T[f]:''}`;
  const n=[];
  if(T)n.push(`Ảnh hưởng thường kéo dài ${T.d}.`);
  if(a.applying===true)n.push('Góc đang tiến lại gần, ảnh hưởng đang tăng dần.');
  else if(a.applying===false)n.push('Góc đang tách ra, ảnh hưởng đang giảm dần.');
  if(tp&&tp.retro&&!['Moon','Sun','Node'].includes(a.t))n.push(`${NAME[a.t]} đang nghịch hành nên góc này có thể quay lại thêm lần nữa.`);
  return {h:`${NAME[a.t]} transit ${a.asp.vi.toLowerCase()} ${NAME[a.n]} gốc`,t:t.trim(),n};
}
function trPoint(p){
  const T=LG.tr[p.id],out=[];
  out.push({h:`Đang ở cung ${SG[si(p.lon)]}`,t:`${NAME[p.id]} lúc này mang màu sắc của ${LG.signQ[si(p.lon)]}.`});
  if(T&&p.house)out.push({h:`Đi qua nhà ${p.house} của lá số gốc`,t:cap(T.hs.replace('{H}',LG.houseD[p.house-1]))});
  return out;
}
// Synastry: a = {a: id của người A, b: id của người B, asp, orb, max, both}, nA/nB = tên hai người
const fill=(s,m)=>s.replace(/\{([A-Z])\}/g,(x,k)=>k in m?m[k]:x);
const GEN=['Uranus','Neptune','Pluto','Chiron'];
function synAspect(a,nA,nB){
  const S=LG.syn,f=FAM[a.asp.k]||'m',o=S.order,ia=o.indexOf(a.a),ib=o.indexOf(a.b);
  const mA=NAME[a.a]||a.a,mB=NAME[a.b]||a.b;let t;
  if(f==='m')t=fill(a.asp.k==='quinc'?S.minor.quinc:S.minor.x,{A:mA,B:mB,P:nA,Q:nB});
  else if(ia>=0&&ib>=0){const first=ia<=ib,pr=S.pair[first?a.a+'|'+a.b:a.b+'|'+a.a];t=fill(pr[f],{P:first?nA:nB,Q:first?nB:nA});}
  else if(a.a===a.b&&GEN.includes(a.a))t=f==='c'?`${nA} và ${nB} có ${mA} ở gần cùng một chỗ, điều thường gặp ở những người sinh gần nhau. Góc này mang tính thế hệ, ít nói về riêng hai người.`:`${mA} của hai người tạo góc ${a.asp.vi.toLowerCase()}, thường do khoảng cách tuổi. Ảnh hưởng mang tính thế hệ, nhẹ ở mức cá nhân.`;
  else if(a.a===a.b&&a.a==='Node')t=f==='c'?`${nA} và ${nB} có cùng hướng phát triển, dễ thấy mình đồng hành trên một chặng đường.`:f==='s'?`Hướng phát triển của ${nA} và ${nB} hỗ trợ nhau.`:`Hướng phát triển của ${nA} và ${nB} khác nhau; người này có thể đang đi con đường người kia đã quen.`;
  else if(!S.rank[a.a]&&!S.rank[a.b])t=fill(S.ang[f],{A:mA,B:mB,P:nA,Q:nB});
  else{const am=(S.rank[a.a]||0)>=(S.rank[a.b]||0),mv=am?a.a:a.b,tc=am?a.b:a.a;
    t=fill(S.act[mv][f],{P:am?nA:nB,Q:am?nB:nA,X:S.fn[tc]||NAME[tc]});}
  const n=[];
  if(a.orb<1)n.push('Góc rất sát (orb dưới 1°), thường được cảm nhận rõ.');
  else if(a.orb>a.max*0.75)n.push('Orb khá rộng, nên ảnh hưởng nhẹ hơn.');
  if(a.both)n.push('Cặp thiên thể này tạo góc theo cả hai chiều giữa hai lá số, nên chủ đề càng được nhấn mạnh.');
  return {h:`${mA} của ${nA} ${a.asp.vi.toLowerCase()} ${mB} của ${nB}`,t:cap(t),n};
}
// Thiên thể id của người `own` rơi vào nhà h của người `oth`
function synHouse(id,own,h,oth){
  return {h:`${NAME[id]||id} của ${own} trong nhà ${h} của ${oth}`,t:fill(LG.syn.house[h-1],{P:own,Q:oth,X:LG.syn.fn[id]||NAME[id],M:NAME[id]})};
}
// ===== Solar return =====
// p: điểm của lá số năm (house = nhà năm, nh = nhà gốc), ang: {k:'asc'|'dsc'|'mc'|'ic', orb} nếu nằm sát một góc
function srAngle(id,ang){
  const R=LG.sr;if(!ang||!R.ang[id])return null;
  return {h:`${NAME[id]} sát ${R.angName[ang.k]} của năm`,t:cap(R.ang[id])+` Góc này thuộc vùng ${R.angWhere[ang.k]}.`};
}
function srPoint(p,ang){
  const R=LG.sr,s=si(p.lon),out=[];
  if(p.id==='ASC'){
    out.push({h:`Cung Mọc của năm ở ${SG[s]}`,t:R.asc[s]});
    if(p.nh)out.push({h:`Rơi vào nhà ${p.nh} của lá số gốc`,t:`Năm này mở ra trong khung cảnh của ${LG.houseD[p.nh-1]}. Những gì bạn bắt đầu năm nay dễ gắn với vùng này của lá số gốc.`});
    return out;
  }
  if(p.id==='MC'){
    out.push({h:`Thiên Đỉnh của năm ở ${SG[s]}`,t:`Mục tiêu và hình ảnh nghề nghiệp năm nay mang màu sắc của ${LG.signQ[s]}.`});
    if(p.nh)out.push({h:`Rơi vào nhà ${p.nh} của lá số gốc`,t:`Điều bạn hướng tới năm nay gắn với ${LG.houseD[p.nh-1]}.`});
    return out;
  }
  if(p.id==='Sun')out.push({h:`Ở ${SG[s]}, đúng vị trí gốc`,t:'Mặt Trời mỗi năm trở về đúng chỗ trong lá số gốc; điều thay đổi từ năm này sang năm khác là nhà mà nó rơi vào.'});
  else out.push({h:`Ở cung ${SG[s]}`,t:`${NAME[p.id]} năm nay mang màu sắc của ${LG.signQ[s]}.`});
  if(p.house){
    if(p.id==='Sun')out.push({h:`Trong nhà ${p.house} của năm`,t:LG.sr.sun[p.house-1]});
    else if(p.id==='Moon')out.push({h:`Trong nhà ${p.house} của năm`,t:LG.sr.moon[p.house-1]});
    else out.push({h:`Trong nhà ${p.house} của năm`,t:cap(`${LG.fn[p.id]||NAME[p.id]} năm nay thể hiện chủ yếu qua ${LG.houseD[p.house-1]}.`)});
  }
  if(p.nh)out.push({h:`Trên lá số gốc: nhà ${p.nh}`,t:`So với lá số gốc, ${NAME[p.id]||p.id} của năm đi qua vùng ${LG.houseD[p.nh-1]}.`});
  const a=srAngle(p.id,ang);if(a)out.push(a);
  return out;
}
// Góc giữa lá số năm và lá số gốc: a = {a: id năm, b: id gốc, asp, orb, max}
function srCross(a){
  const f=FAM[a.asp.k]||'m',fa=LG.fn[a.a]||NAME[a.a],fb=LG.fn[a.b]||NAME[a.b];
  const t=`Trong năm này, ${fa} chạm vào ${fb} của lá số gốc. ${LG.sr.cross[f]}`;
  const n=[];
  if(a.orb<0.5)n.push('Góc rất sát (orb dưới 0,5°), là một trong những điểm nhấn của năm.');
  if(a.a==='ASC'||a.a==='MC')n.push('Góc của lá số năm chạm vào lá số gốc thường được xem là rất rõ trong năm.');
  return {h:`${NAME[a.a]||a.a} của năm ${a.asp.vi.toLowerCase()} ${NAME[a.b]||a.b} gốc`,t:cap(t),n};
}
// ===== Progressed =====
// p: điểm tiến trình (house = nhà tiến trình, nh = nhà gốc), n: điểm gốc cùng id (nếu có)
function pgPoint(p,n){
  const G=LG.pg,s=si(p.lon),out=[],nm=NAME[p.id]||p.id;
  if(p.id==='Moon')out.push({h:`Mặt Trăng tiến trình ở ${SG[s]}`,t:G.moonSign[s]+' Mặt Trăng tiến trình đi khoảng 12 đến 15 độ mỗi năm, nên đây là “khí hậu cảm xúc” của khoảng 2 đến 2,5 năm.'});
  else if(p.id==='Sun')out.push({h:`Mặt Trời tiến trình ở ${SG[s]}`,t:`Giai đoạn này bạn trở nên ${G.sunSign[s]}. Mặt Trời tiến trình đi khoảng 1 độ mỗi năm và khoảng 30 năm mới đổi cung, nên đây là chủ đề nền của cả một chặng đời.`});
  else if(p.id==='ASC')out.push({h:`Cung Mọc tiến trình ở ${SG[s]}`,t:`Cách bạn bước ra thế giới giai đoạn này mang màu sắc của ${LG.signQ[s]}.`});
  else if(p.id==='MC')out.push({h:`Thiên Đỉnh tiến trình ở ${SG[s]}`,t:`Mục tiêu và hình ảnh nghề nghiệp giai đoạn này mang màu sắc của ${LG.signQ[s]}.`});
  else out.push({h:`${nm} tiến trình ở cung ${SG[s]}`,t:cap(`${LG.fn[p.id]||nm} giai đoạn này mang màu sắc của ${LG.signQ[s]}.`)});
  if(n&&si(n.lon)!==s&&p.id!=='Moon')out.push({h:`Đã đổi cung so với lá số gốc`,t:`Trong lá số gốc, ${nm} ở ${SG[si(n.lon)]}. Việc đổi sang ${SG[s]} thường được cảm nhận như một chủ đề mới mở ra ở phần ${LG.fn[p.id]||nm}.`});
  if(p.nh){
    if(p.id==='Moon')out.push({h:`Đi qua nhà ${p.nh} của lá số gốc`,t:G.moonHouse[p.nh-1]});
    else out.push({h:`Đi qua nhà ${p.nh} của lá số gốc`,t:`So với lá số gốc, ${nm} tiến trình đang ở vùng ${LG.houseD[p.nh-1]}.`});
  }
  if(n&&p.kind==='planet'&&!['Sun','Moon','Node'].includes(p.id)&&!!n.retro!==!!p.retro)
    out.push({h:p.retro?'Đổi sang nghịch hành':'Đổi sang đi thuận',t:`${nm} ${p.retro?G.retro.toR:G.retro.toD}`});
  return out;
}
// Góc giữa điểm tiến trình a.a và điểm gốc a.b
function pgCross(a){
  const G=LG.pg,f=FAM[a.asp.k]||'m',fb=LG.fn[a.b]||NAME[a.b],T=G.mv[a.a];
  const raw=f==='m'||!T?G.minor:T[f];
  const t=raw.replace('{Y}',fb);
  const n=[];
  if(a.orb<0.25)n.push('Góc gần như chính xác vào lúc này.');
  if(a.a==='Moon')n.push('Mặt Trăng tiến trình đi nhanh nên góc này chỉ kéo dài vài tháng.');
  else if(['Sun','Mercury','Venus','Mars','ASC','MC'].includes(a.a))n.push('Góc tiến trình thường được cảm nhận trong khoảng một đến hai năm quanh lúc chính xác.');
  return {h:`${NAME[a.a]||a.a} tiến trình ${a.asp.vi.toLowerCase()} ${NAME[a.b]||a.b} gốc`,t:cap(t),n};
}
// ===== Composite / Davison =====
// p: điểm của lá số chung (house = nhà của lá số chung, có thể null khi không rõ giờ sinh), dav: true nếu là lá Davison
function cmpPoint(p,dav){
  const K=LG.cmp,s=si(p.lon),out=[],nm=NAME[p.id]||p.id,fn=K.fn[p.id]||nm;
  if(p.id==='ASC'){out.push({h:`Cung Mọc chung ở ${SG[s]}`,t:K.asc[s]});return out;}
  if(p.id==='MC'){out.push({h:`Thiên Đỉnh chung ở ${SG[s]}`,t:`Mục tiêu chung và hình ảnh của hai người trước xã hội mang màu sắc của ${LG.signQ[s]}.`});return out;}
  if(p.id==='Sun')out.push({h:`Ở cung ${SG[s]}`,t:`Mục đích chung của hai người mang màu sắc của ${LG.signQ[s]}.`});
  else if(p.id==='Moon')out.push({h:`Ở cung ${SG[s]}`,t:`Không khí cảm xúc giữa hai người mang màu sắc của ${LG.signQ[s]}.`});
  else out.push({h:`Ở cung ${SG[s]}`,t:cap(`${fn} mang màu sắc của ${LG.signQ[s]}.`)});
  if(p.house){
    const h=p.house;
    if(p.id==='Sun')out.push({h:`Trong nhà ${h}`,t:K.sunH[h-1]});
    else if(p.id==='Moon')out.push({h:`Trong nhà ${h}`,t:K.moonH[h-1]});
    else out.push({h:`Trong nhà ${h}`,t:cap(`${fn} thể hiện chủ yếu qua ${K.house[h-1]}.`)});
  }
  if(dav&&p.retro&&p.kind==='planet')out.push({h:'Nghịch hành',t:K.retro});
  return out;
}
const SLOW=['Uranus','Neptune','Pluto','Chiron'];
// a: {a,b,asp,orb,max} trong lá số chung
function cmpAspect(a){
  const K=LG.cmp,f=FAM[a.asp.k]||'m',mA=NAME[a.a]||a.a,mB=NAME[a.b]||a.b;
  const pr=K.pair[a.a+'|'+a.b]||K.pair[a.b+'|'+a.a],an=a.a==='ASC'||a.a==='MC'?a.a:a.b==='ASC'||a.b==='MC'?a.b:null;
  let t;
  if(pr&&f!=='m')t=pr[f];
  else if(an&&f!=='m'){const o=an===a.a?a.b:a.a;t=K.ang[an][f].replace('{X}',K.fn[o]||NAME[o]||o);}
  else t=(f==='m'?(a.asp.k==='quinc'?K.x.quinc:K.x.m):K.x[f]).replace('{A}',`“${K.fn[a.a]||mA}”`).replace('{B}',`“${K.fn[a.b]||mB}”`);
  const n=[];
  if(a.orb<1)n.push('Góc rất sát (orb dưới 1°), thường được cảm nhận rõ trong mối quan hệ.');
  else if(a.orb>a.max*0.75)n.push('Orb khá rộng, nên ảnh hưởng nhẹ hơn.');
  if(SLOW.includes(a.a)&&SLOW.includes(a.b))n.push(K.gen);
  return {h:`${mA} ${a.asp.vi.toLowerCase()} ${mB}`,t:cap(t),n};
}
root.LuanGiai={point,aspect,trAspect,trPoint,synAspect,synHouse,srPoint,srCross,srAngle,pgPoint,pgCross,cmpPoint,cmpAspect,NAME,data:LG};
})(typeof window!=='undefined'?window:globalThis);
