const path = require('path');

module.exports = {
  entry: './src/index.js', // আমাদের এন্ট্রি ফাইল
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js', // বান্ডেল হয়ে এই নামে সেভ হবে
  },
  mode: 'development', // ডেভেলপমেন্ট মোড
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'), // যেখান থেকে সার্ভার ফাইল দেখাবে
    },
    compress: true,
    port: 3000,
    hot: true, // লাইভ রিলোড চালু
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'], // CSS বান্ডেল করার জন্য
      },
      {
        test: /\.m?js$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: 'babel-loader', // আধুনিক JS-কে পুরোনো ব্রাউজার ফ্রেন্ডলি করতে
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
    ],
  },
};