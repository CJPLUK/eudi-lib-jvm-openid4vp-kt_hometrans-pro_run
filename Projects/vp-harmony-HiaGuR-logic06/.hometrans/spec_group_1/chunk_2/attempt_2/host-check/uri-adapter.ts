export default {URI:class {constructor(text){if(/[\s<>"{}|\\^`]/.test(text)||/%(?![0-9a-fA-F]{2})/.test(text)){throw new Error('Invalid URI')}new URL(text,'https://relative.example')}}};
