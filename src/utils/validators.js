//register
export const validateRegister = ({
  username,
  fullname,
  email,
  pass,
  confirm_password,
}) => {
  const errors = {};

  if (!username) {
    errors.username = "Vui lòng nhập tên đăng nhập";
  }

  if (!fullname) {
    errors.fullname = "Vui lòng nhập họ tên";
  }

  if (!email) {
    errors.email = "Vui lòng nhập email";
  }

  if (!pass) {
    errors.pass = "Vui lòng nhập mật khẩu";
  } else if (pass.length < 6) {
    errors.pass = "Mật khẩu phải >= 6 ký tự";
  }

  if (!confirm_password) {
    errors.confirm_password = "Vui lòng nhập lại mật khẩu";
  } else if (pass !== confirm_password) {
    errors.confirm_password = "Mật khẩu không khớp";
  }

  return errors;
};
//login
export const validateLogin = (data) => {
    const errors = {};

    if (!data.username) {
        errors.username = "Username không được bỏ trống";
    }

    if (!data.password) {
        errors.password = "Password không được bỏ trống";
    }

    return errors;
};
//products
export const validateProduct = (data) => {
  const errors = {};

  if (!data.product_name?.trim()) {
    errors.product_name = "Vui lòng nhập tên sản phẩm";
  }

  if (!data.alias?.trim()) {
    errors.alias = "Vui lòng nhập alias";
  } else if (!/^[a-z0-9-]+$/.test(data.alias)) {
    errors.alias = "Alias không hợp lệ (chỉ a-z, 0-9, -)";
  }

  if (!data.cat_id || data.cat_id <= 0) {
    errors.cat_id = "Danh mục không hợp lệ";
  }

  if (!data.brand_id || data.brand_id <= 0) {
    errors.brand_id = "Brand không hợp lệ";
  }

  if (!data.price || data.price <= 0) {
    errors.price = "Giá phải lớn hơn 0";
  }

  if (data.sale_price && data.sale_price > data.price) {
    errors.sale_price = "Giá khuyến mãi phải nhỏ hơn giá gốc";
  }

  if (!data.launch_date) {
    errors.launch_date = "Vui lòng chọn ngày";
  }

  if (!data.tag?.trim()) {
    errors.tag = "Vui lòng nhập tag";
  }

  if (data.view < 0) {
    errors.view = "View không hợp lệ";
  }

  if (![0, 1].includes(Number(data.status))) {
    errors.status = "Trạng thái không hợp lệ";
  }

  return errors;
};
//contact
export const validateContact = ({ name, email, title, content }) => {
  const errors = {};

  if (!name?.trim()) {
    errors.name = "Vui lòng nhập họ và tên";
  }

  if (!email?.trim()) {
    errors.email = "Vui lòng nhập email";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)
  ) {
    errors.email = "Email không hợp lệ";
  }

  if (!title?.trim()) {
    errors.title = "Vui lòng nhập tiêu đề";
  }

  if (!content?.trim()) {
    errors.content = "Vui lòng nhập nội dung";
  }

  return errors;
};
