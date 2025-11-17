-- phpMyAdmin SQL Dump
-- version 4.1.14
-- http://www.phpmyadmin.net
--
-- Host: 127.0.0.1
-- Generation Time: Nov 14, 2025 at 01:19 PM
-- Server version: 5.6.17
-- PHP Version: 5.5.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;

--
-- Database: `quizapp`
--

-- --------------------------------------------------------

--
-- Table structure for table `quiz_details`
--

CREATE TABLE IF NOT EXISTS `quiz_details` (
  `user_id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `fullname` varchar(100) NOT NULL,
  `matric` varchar(50) NOT NULL,
  `email` varchar(255) NOT NULL,
  `hash` varchar(255) NOT NULL,
  `reset_token` varchar(255) NOT NULL,
  `token_expiry` datetime NOT NULL,
  `date_created` date NOT NULL,
  `time_created` time NOT NULL,
  PRIMARY KEY (`user_id`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=2 ;

--
-- Dumping data for table `quiz_details`
--

INSERT INTO `quiz_details` (`user_id`, `fullname`, `matric`, `email`, `hash`, `reset_token`, `token_expiry`, `date_created`, `time_created`) VALUES
(1, 'Famous Funso', 'MTE/2020/1059', 'famoulogy@gmail.com', '$2y$10$GpKJ7J5re6UUfFS10zkJ5OehCFkd4OI.rZgVQ0zXqU3hRicT2zDYK', '2e1a279b6700742cf79e8b14db46b60c7f8150641b612b742519808b9d0b6e8e0e2c1482bf706c456996a5f336d61b3a6e45', '2025-11-13 20:58:33', '2025-11-13', '20:29:30');

-- --------------------------------------------------------

--
-- Table structure for table `quiz_results`
--

CREATE TABLE IF NOT EXISTS `quiz_results` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `fullname` varchar(100) NOT NULL,
  `matric` varchar(50) NOT NULL,
  `subject` varchar(50) NOT NULL,
  `score` int(11) NOT NULL,
  `percentage` decimal(5,2) NOT NULL,
  `time_taken` time NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB  DEFAULT CHARSET=latin1 AUTO_INCREMENT=4 ;

--
-- Dumping data for table `quiz_results`
--

INSERT INTO `quiz_results` (`id`, `fullname`, `matric`, `subject`, `score`, `percentage`, `time_taken`) VALUES
(1, 'Famous Funso', 'MTE/2020/1059', 'History', 9, '90.00', '00:00:00'),
(2, 'Kingsley King', 'MEE/2027/1100', 'Geography', 10, '100.00', '03:41:53'),
(3, 'peter', 'cve/2020/1033', 'Geography', 3, '30.00', '23:27:20');

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
