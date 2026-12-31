import type { Continent, CountryMeta } from '../types/travel';

export const CONTINENTS: Continent[] = [
  'Europe',
  'North America',
  'South America',
  'Asia',
  'Africa',
  'Oceania',
];

/**
 * Canonical catalog of 197 sovereign countries (195 UN member/observer states + Taiwan + Kosovo)
 * plus 14 frequently tracked travel territories (marked `territory: true`).
 * Mapped cleanly to `world-atlas/countries-50m.json` numeric IDs or feature names.
 */
const RAW_COUNTRIES: CountryMeta[] = [
  // AFRICA
  { iso3: 'DZA', iso2: 'DZ', isoNumeric: '012', name: 'Algeria', continent: 'Africa', centroid: [2.6, 28.0] },
  { iso3: 'AGO', iso2: 'AO', isoNumeric: '024', name: 'Angola', continent: 'Africa', centroid: [17.5, -12.3] },
  { iso3: 'BEN', iso2: 'BJ', isoNumeric: '204', name: 'Benin', continent: 'Africa', centroid: [2.3, 9.6] },
  { iso3: 'BWA', iso2: 'BW', isoNumeric: '072', name: 'Botswana', continent: 'Africa', centroid: [24.7, -22.2] },
  { iso3: 'BFA', iso2: 'BF', isoNumeric: '854', name: 'Burkina Faso', continent: 'Africa', centroid: [-1.7, 12.3] },
  { iso3: 'BDI', iso2: 'BI', isoNumeric: '108', name: 'Burundi', continent: 'Africa', centroid: [29.9, -3.4] },
  { iso3: 'CPV', iso2: 'CV', isoNumeric: '132', name: 'Cabo Verde', aliases: ['Cape Verde'], continent: 'Africa', centroid: [-23.6, 15.1], microstate: true },
  { iso3: 'CMR', iso2: 'CM', isoNumeric: '120', name: 'Cameroon', continent: 'Africa', centroid: [12.7, 5.7] },
  { iso3: 'CAF', iso2: 'CF', isoNumeric: '140', name: 'Central African Republic', aliases: ['Central African Rep.'], continent: 'Africa', centroid: [20.5, 6.6] },
  { iso3: 'TCD', iso2: 'TD', isoNumeric: '148', name: 'Chad', continent: 'Africa', centroid: [18.7, 15.4] },
  { iso3: 'COM', iso2: 'KM', isoNumeric: '174', name: 'Comoros', continent: 'Africa', centroid: [43.3, -11.7], microstate: true },
  { iso3: 'COG', iso2: 'CG', isoNumeric: '178', name: 'Republic of the Congo', aliases: ['Congo', 'Congo-Brazzaville'], continent: 'Africa', centroid: [15.2, -0.8] },
  { iso3: 'COD', iso2: 'CD', isoNumeric: '180', name: 'Democratic Republic of the Congo', aliases: ['Dem. Rep. Congo', 'DR Congo', 'DRC'], continent: 'Africa', centroid: [23.6, -2.9] },
  { iso3: 'CIV', iso2: 'CI', isoNumeric: '384', name: "Côte d'Ivoire", aliases: ['Ivory Coast', "Cote d'Ivoire"], continent: 'Africa', centroid: [-5.5, 7.6] },
  { iso3: 'DJI', iso2: 'DJ', isoNumeric: '262', name: 'Djibouti', continent: 'Africa', centroid: [42.6, 11.8] },
  { iso3: 'EGY', iso2: 'EG', isoNumeric: '818', name: 'Egypt', continent: 'Africa', centroid: [30.8, 26.8] },
  { iso3: 'GNQ', iso2: 'GQ', isoNumeric: '226', name: 'Equatorial Guinea', aliases: ['Eq. Guinea'], continent: 'Africa', centroid: [10.3, 1.7] },
  { iso3: 'ERI', iso2: 'ER', isoNumeric: '232', name: 'Eritrea', continent: 'Africa', centroid: [38.9, 15.2] },
  { iso3: 'SWZ', iso2: 'SZ', isoNumeric: '748', name: 'Eswatini', aliases: ['Swaziland', 'eSwatini'], continent: 'Africa', centroid: [31.5, -26.5] },
  { iso3: 'ETH', iso2: 'ET', isoNumeric: '231', name: 'Ethiopia', continent: 'Africa', centroid: [39.6, 8.6] },
  { iso3: 'GAB', iso2: 'GA', isoNumeric: '266', name: 'Gabon', continent: 'Africa', centroid: [11.8, -0.6] },
  { iso3: 'GMB', iso2: 'GM', isoNumeric: '270', name: 'Gambia', aliases: ['The Gambia'], continent: 'Africa', centroid: [-15.4, 13.4] },
  { iso3: 'GHA', iso2: 'GH', isoNumeric: '288', name: 'Ghana', continent: 'Africa', centroid: [-1.2, 7.9] },
  { iso3: 'GIN', iso2: 'GN', isoNumeric: '324', name: 'Guinea', continent: 'Africa', centroid: [-10.9, 10.4] },
  { iso3: 'GNB', iso2: 'GW', isoNumeric: '624', name: 'Guinea-Bissau', continent: 'Africa', centroid: [-15.0, 12.0] },
  { iso3: 'KEN', iso2: 'KE', isoNumeric: '404', name: 'Kenya', continent: 'Africa', centroid: [37.9, 0.5] },
  { iso3: 'LSO', iso2: 'LS', isoNumeric: '426', name: 'Lesotho', continent: 'Africa', centroid: [28.2, -29.6] },
  { iso3: 'LBR', iso2: 'LR', isoNumeric: '430', name: 'Liberia', continent: 'Africa', centroid: [-9.4, 6.4] },
  { iso3: 'LBY', iso2: 'LY', isoNumeric: '434', name: 'Libya', continent: 'Africa', centroid: [17.2, 27.0] },
  { iso3: 'MDG', iso2: 'MG', isoNumeric: '450', name: 'Madagascar', continent: 'Africa', centroid: [46.7, -19.4] },
  { iso3: 'MWI', iso2: 'MW', isoNumeric: '454', name: 'Malawi', continent: 'Africa', centroid: [34.3, -13.2] },
  { iso3: 'MLI', iso2: 'ML', isoNumeric: '466', name: 'Mali', continent: 'Africa', centroid: [-3.5, 17.3] },
  { iso3: 'MRT', iso2: 'MR', isoNumeric: '478', name: 'Mauritania', continent: 'Africa', centroid: [-10.9, 20.3] },
  { iso3: 'MUS', iso2: 'MU', isoNumeric: '480', name: 'Mauritius', continent: 'Africa', centroid: [57.6, -20.3], microstate: true },
  { iso3: 'MAR', iso2: 'MA', isoNumeric: '504', name: 'Morocco', continent: 'Africa', centroid: [-7.1, 31.8] },
  { iso3: 'MOZ', iso2: 'MZ', isoNumeric: '508', name: 'Mozambique', continent: 'Africa', centroid: [35.5, -17.3] },
  { iso3: 'NAM', iso2: 'NA', isoNumeric: '516', name: 'Namibia', continent: 'Africa', centroid: [17.2, -22.1] },
  { iso3: 'NER', iso2: 'NE', isoNumeric: '562', name: 'Niger', continent: 'Africa', centroid: [9.4, 17.4] },
  { iso3: 'NGA', iso2: 'NG', isoNumeric: '566', name: 'Nigeria', continent: 'Africa', centroid: [8.1, 9.6] },
  { iso3: 'RWA', iso2: 'RW', isoNumeric: '646', name: 'Rwanda', continent: 'Africa', centroid: [29.9, -2.0] },
  { iso3: 'STP', iso2: 'ST', isoNumeric: '678', name: 'São Tomé and Príncipe', aliases: ['Sao Tome and Principe', 'São Tomé and Principe'], continent: 'Africa', centroid: [6.6, 0.2], microstate: true },
  { iso3: 'SEN', iso2: 'SN', isoNumeric: '686', name: 'Senegal', continent: 'Africa', centroid: [-14.5, 14.4] },
  { iso3: 'SYC', iso2: 'SC', isoNumeric: '690', name: 'Seychelles', continent: 'Africa', centroid: [55.5, -4.7], microstate: true },
  { iso3: 'SLE', iso2: 'SL', isoNumeric: '694', name: 'Sierra Leone', continent: 'Africa', centroid: [-11.8, 8.6] },
  { iso3: 'SOM', iso2: 'SO', isoNumeric: '706', name: 'Somalia', continent: 'Africa', centroid: [45.7, 5.8] },
  { iso3: 'ZAF', iso2: 'ZA', isoNumeric: '710', name: 'South Africa', continent: 'Africa', centroid: [25.1, -29.0] },
  { iso3: 'SSD', iso2: 'SS', isoNumeric: '728', name: 'South Sudan', aliases: ['S. Sudan'], continent: 'Africa', centroid: [30.2, 7.3] },
  { iso3: 'SDN', iso2: 'SD', isoNumeric: '729', name: 'Sudan', continent: 'Africa', centroid: [30.0, 16.0] },
  { iso3: 'TZA', iso2: 'TZ', isoNumeric: '834', name: 'Tanzania', continent: 'Africa', centroid: [34.8, -6.3] },
  { iso3: 'TGO', iso2: 'TG', isoNumeric: '768', name: 'Togo', continent: 'Africa', centroid: [1.0, 8.5] },
  { iso3: 'TUN', iso2: 'TN', isoNumeric: '788', name: 'Tunisia', continent: 'Africa', centroid: [9.6, 34.1] },
  { iso3: 'UGA', iso2: 'UG', isoNumeric: '800', name: 'Uganda', continent: 'Africa', centroid: [32.4, 1.3] },
  { iso3: 'ZMB', iso2: 'ZM', isoNumeric: '894', name: 'Zambia', continent: 'Africa', centroid: [27.8, -13.4] },
  { iso3: 'ZWE', iso2: 'ZW', isoNumeric: '716', name: 'Zimbabwe', continent: 'Africa', centroid: [29.9, -19.0] },

  // ASIA
  { iso3: 'AFG', iso2: 'AF', isoNumeric: '004', name: 'Afghanistan', continent: 'Asia', centroid: [66.0, 33.8] },
  { iso3: 'ARM', iso2: 'AM', isoNumeric: '051', name: 'Armenia', continent: 'Asia', centroid: [44.9, 40.3] },
  { iso3: 'AZE', iso2: 'AZ', isoNumeric: '031', name: 'Azerbaijan', continent: 'Asia', centroid: [47.5, 40.3] },
  { iso3: 'BHR', iso2: 'BH', isoNumeric: '048', name: 'Bahrain', continent: 'Asia', centroid: [50.5, 26.0], microstate: true },
  { iso3: 'BGD', iso2: 'BD', isoNumeric: '050', name: 'Bangladesh', continent: 'Asia', centroid: [90.3, 23.8] },
  { iso3: 'BTN', iso2: 'BT', isoNumeric: '064', name: 'Bhutan', continent: 'Asia', centroid: [90.4, 27.4] },
  { iso3: 'BRN', iso2: 'BN', isoNumeric: '096', name: 'Brunei', aliases: ['Brunei Darussalam'], continent: 'Asia', centroid: [114.7, 4.5] },
  { iso3: 'KHM', iso2: 'KH', isoNumeric: '116', name: 'Cambodia', continent: 'Asia', centroid: [104.9, 12.7] },
  { iso3: 'CHN', iso2: 'CN', isoNumeric: '156', name: 'China', continent: 'Asia', centroid: [103.8, 36.6] },
  { iso3: 'CYP', iso2: 'CY', isoNumeric: '196', name: 'Cyprus', continent: 'Asia', centroid: [33.2, 35.0] },
  { iso3: 'GEO', iso2: 'GE', isoNumeric: '268', name: 'Georgia', continent: 'Asia', centroid: [43.5, 42.2] },
  { iso3: 'IND', iso2: 'IN', isoNumeric: '356', name: 'India', continent: 'Asia', centroid: [79.6, 22.9] },
  { iso3: 'IDN', iso2: 'ID', isoNumeric: '360', name: 'Indonesia', continent: 'Asia', centroid: [117.3, -2.2] },
  { iso3: 'IRN', iso2: 'IR', isoNumeric: '364', name: 'Iran', continent: 'Asia', centroid: [54.3, 32.6] },
  { iso3: 'IRQ', iso2: 'IQ', isoNumeric: '368', name: 'Iraq', continent: 'Asia', centroid: [43.7, 33.0] },
  { iso3: 'ISR', iso2: 'IL', isoNumeric: '376', name: 'Israel', continent: 'Asia', centroid: [35.0, 31.4] },
  { iso3: 'JPN', iso2: 'JP', isoNumeric: '392', name: 'Japan', continent: 'Asia', centroid: [138.0, 36.2] },
  { iso3: 'JOR', iso2: 'JO', isoNumeric: '400', name: 'Jordan', continent: 'Asia', centroid: [36.8, 31.2] },
  { iso3: 'KAZ', iso2: 'KZ', isoNumeric: '398', name: 'Kazakhstan', continent: 'Asia', centroid: [67.2, 48.2] },
  { iso3: 'KWT', iso2: 'KW', isoNumeric: '414', name: 'Kuwait', continent: 'Asia', centroid: [47.6, 29.3] },
  { iso3: 'KGZ', iso2: 'KG', isoNumeric: '417', name: 'Kyrgyzstan', continent: 'Asia', centroid: [74.5, 41.5] },
  { iso3: 'LAO', iso2: 'LA', isoNumeric: '418', name: 'Laos', aliases: ['Lao PDR'], continent: 'Asia', centroid: [102.6, 18.5] },
  { iso3: 'LBN', iso2: 'LB', isoNumeric: '422', name: 'Lebanon', continent: 'Asia', centroid: [35.9, 33.9] },
  { iso3: 'MYS', iso2: 'MY', isoNumeric: '458', name: 'Malaysia', continent: 'Asia', centroid: [109.7, 3.8] },
  { iso3: 'MDV', iso2: 'MV', isoNumeric: '462', name: 'Maldives', continent: 'Asia', centroid: [73.5, 4.2], microstate: true },
  { iso3: 'MNG', iso2: 'MN', isoNumeric: '496', name: 'Mongolia', continent: 'Asia', centroid: [103.1, 46.8] },
  { iso3: 'MMR', iso2: 'MM', isoNumeric: '104', name: 'Myanmar', aliases: ['Burma'], continent: 'Asia', centroid: [96.5, 21.2] },
  { iso3: 'NPL', iso2: 'NP', isoNumeric: '524', name: 'Nepal', continent: 'Asia', centroid: [83.9, 28.3] },
  { iso3: 'PRK', iso2: 'KP', isoNumeric: '408', name: 'North Korea', continent: 'Asia', centroid: [127.2, 40.1] },
  { iso3: 'OMN', iso2: 'OM', isoNumeric: '512', name: 'Oman', continent: 'Asia', centroid: [56.1, 20.6] },
  { iso3: 'PAK', iso2: 'PK', isoNumeric: '586', name: 'Pakistan', continent: 'Asia', centroid: [69.3, 29.9] },
  { iso3: 'PSE', iso2: 'PS', isoNumeric: '275', name: 'Palestine', continent: 'Asia', centroid: [35.2, 31.9] },
  { iso3: 'PHL', iso2: 'PH', isoNumeric: '608', name: 'Philippines', continent: 'Asia', centroid: [122.9, 11.7] },
  { iso3: 'QAT', iso2: 'QA', isoNumeric: '634', name: 'Qatar', continent: 'Asia', centroid: [51.2, 25.3] },
  { iso3: 'SAU', iso2: 'SA', isoNumeric: '682', name: 'Saudi Arabia', continent: 'Asia', centroid: [44.5, 24.1] },
  { iso3: 'SGP', iso2: 'SG', isoNumeric: '702', name: 'Singapore', continent: 'Asia', centroid: [103.8, 1.35], microstate: true },
  { iso3: 'KOR', iso2: 'KR', isoNumeric: '410', name: 'South Korea', aliases: ['Korea', 'Republic of Korea'], continent: 'Asia', centroid: [127.8, 36.4] },
  { iso3: 'LKA', iso2: 'LK', isoNumeric: '144', name: 'Sri Lanka', continent: 'Asia', centroid: [80.7, 7.6] },
  { iso3: 'SYR', iso2: 'SY', isoNumeric: '760', name: 'Syria', continent: 'Asia', centroid: [38.5, 35.0] },
  { iso3: 'TWN', iso2: 'TW', isoNumeric: '158', name: 'Taiwan', continent: 'Asia', centroid: [120.9, 23.7] },
  { iso3: 'TJK', iso2: 'TJ', isoNumeric: '762', name: 'Tajikistan', continent: 'Asia', centroid: [71.0, 38.5] },
  { iso3: 'THA', iso2: 'TH', isoNumeric: '764', name: 'Thailand', continent: 'Asia', centroid: [101.0, 15.1] },
  { iso3: 'TLS', iso2: 'TL', isoNumeric: '626', name: 'Timor-Leste', aliases: ['East Timor'], continent: 'Asia', centroid: [125.8, -8.8] },
  { iso3: 'TUR', iso2: 'TR', isoNumeric: '792', name: 'Turkey', aliases: ['Türkiye', 'Turkiye'], continent: 'Asia', centroid: [35.2, 39.1] },
  { iso3: 'TKM', iso2: 'TM', isoNumeric: '795', name: 'Turkmenistan', continent: 'Asia', centroid: [59.4, 39.1] },
  { iso3: 'ARE', iso2: 'AE', isoNumeric: '784', name: 'United Arab Emirates', aliases: ['UAE'], continent: 'Asia', centroid: [54.3, 23.9] },
  { iso3: 'UZB', iso2: 'UZ', isoNumeric: '860', name: 'Uzbekistan', continent: 'Asia', centroid: [63.1, 41.8] },
  { iso3: 'VNM', iso2: 'VN', isoNumeric: '704', name: 'Vietnam', aliases: ['Viet Nam'], continent: 'Asia', centroid: [106.3, 16.6] },
  { iso3: 'YEM', iso2: 'YE', isoNumeric: '887', name: 'Yemen', continent: 'Asia', centroid: [47.6, 15.9] },

  // EUROPE
  { iso3: 'ALB', iso2: 'AL', isoNumeric: '008', name: 'Albania', continent: 'Europe', centroid: [20.1, 41.1] },
  { iso3: 'AND', iso2: 'AD', isoNumeric: '020', name: 'Andorra', continent: 'Europe', centroid: [1.5, 42.5], microstate: true },
  { iso3: 'AUT', iso2: 'AT', isoNumeric: '040', name: 'Austria', continent: 'Europe', centroid: [14.1, 47.6] },
  { iso3: 'BLR', iso2: 'BY', isoNumeric: '112', name: 'Belarus', continent: 'Europe', centroid: [28.0, 53.5] },
  { iso3: 'BEL', iso2: 'BE', isoNumeric: '056', name: 'Belgium', continent: 'Europe', centroid: [4.6, 50.6] },
  { iso3: 'BIH', iso2: 'BA', isoNumeric: '070', name: 'Bosnia and Herzegovina', aliases: ['Bosnia and Herz.', 'Bosnia'], continent: 'Europe', centroid: [17.8, 44.2] },
  { iso3: 'BGR', iso2: 'BG', isoNumeric: '100', name: 'Bulgaria', continent: 'Europe', centroid: [25.2, 42.8] },
  { iso3: 'HRV', iso2: 'HR', isoNumeric: '191', name: 'Croatia', continent: 'Europe', centroid: [16.4, 45.1] },
  { iso3: 'CZE', iso2: 'CZ', isoNumeric: '203', name: 'Czechia', aliases: ['Czech Republic'], continent: 'Europe', centroid: [15.3, 49.7] },
  { iso3: 'DNK', iso2: 'DK', isoNumeric: '208', name: 'Denmark', continent: 'Europe', centroid: [10.0, 56.0] },
  { iso3: 'EST', iso2: 'EE', isoNumeric: '233', name: 'Estonia', continent: 'Europe', centroid: [25.5, 58.7] },
  { iso3: 'FIN', iso2: 'FI', isoNumeric: '246', name: 'Finland', continent: 'Europe', centroid: [26.3, 64.5] },
  { iso3: 'FRA', iso2: 'FR', isoNumeric: '250', name: 'France', continent: 'Europe', centroid: [2.2, 46.6] },
  { iso3: 'DEU', iso2: 'DE', isoNumeric: '276', name: 'Germany', continent: 'Europe', centroid: [10.4, 51.1] },
  { iso3: 'GRC', iso2: 'GR', isoNumeric: '300', name: 'Greece', continent: 'Europe', centroid: [22.9, 39.1] },
  { iso3: 'HUN', iso2: 'HU', isoNumeric: '348', name: 'Hungary', continent: 'Europe', centroid: [19.4, 47.2] },
  { iso3: 'ISL', iso2: 'IS', isoNumeric: '352', name: 'Iceland', continent: 'Europe', centroid: [-18.6, 65.0] },
  { iso3: 'IRL', iso2: 'IE', isoNumeric: '372', name: 'Ireland', continent: 'Europe', centroid: [-8.1, 53.2] },
  { iso3: 'ITA', iso2: 'IT', isoNumeric: '380', name: 'Italy', continent: 'Europe', centroid: [12.1, 42.8] },
  { iso3: 'XKX', iso2: 'XK', atlasName: 'Kosovo', name: 'Kosovo', continent: 'Europe', centroid: [20.9, 42.6] },
  { iso3: 'LVA', iso2: 'LV', isoNumeric: '428', name: 'Latvia', continent: 'Europe', centroid: [24.9, 56.9] },
  { iso3: 'LIE', iso2: 'LI', isoNumeric: '438', name: 'Liechtenstein', continent: 'Europe', centroid: [9.55, 47.16], microstate: true },
  { iso3: 'LTU', iso2: 'LT', isoNumeric: '440', name: 'Lithuania', continent: 'Europe', centroid: [23.9, 55.3] },
  { iso3: 'LUX', iso2: 'LU', isoNumeric: '442', name: 'Luxembourg', continent: 'Europe', centroid: [6.1, 49.8], microstate: true },
  { iso3: 'MLT', iso2: 'MT', isoNumeric: '470', name: 'Malta', continent: 'Europe', centroid: [14.4, 35.9], microstate: true },
  { iso3: 'MDA', iso2: 'MD', isoNumeric: '498', name: 'Moldova', continent: 'Europe', centroid: [28.5, 47.2] },
  { iso3: 'MCO', iso2: 'MC', isoNumeric: '492', name: 'Monaco', continent: 'Europe', centroid: [7.42, 43.73], microstate: true },
  { iso3: 'MNE', iso2: 'ME', isoNumeric: '499', name: 'Montenegro', continent: 'Europe', centroid: [19.2, 42.8] },
  { iso3: 'NLD', iso2: 'NL', isoNumeric: '528', name: 'Netherlands', aliases: ['Holland', 'The Netherlands'], continent: 'Europe', centroid: [5.3, 52.2] },
  { iso3: 'MKD', iso2: 'MK', isoNumeric: '807', name: 'North Macedonia', aliases: ['Macedonia'], continent: 'Europe', centroid: [21.7, 41.6] },
  { iso3: 'NOR', iso2: 'NO', isoNumeric: '578', name: 'Norway', continent: 'Europe', centroid: [10.8, 64.5] },
  { iso3: 'POL', iso2: 'PL', isoNumeric: '616', name: 'Poland', continent: 'Europe', centroid: [19.4, 52.1] },
  { iso3: 'PRT', iso2: 'PT', isoNumeric: '620', name: 'Portugal', continent: 'Europe', centroid: [-8.5, 39.6] },
  { iso3: 'ROU', iso2: 'RO', isoNumeric: '642', name: 'Romania', continent: 'Europe', centroid: [25.0, 45.8] },
  { iso3: 'RUS', iso2: 'RU', isoNumeric: '643', name: 'Russia', aliases: ['Russian Federation'], continent: 'Europe', centroid: [96.7, 61.9] },
  { iso3: 'SMR', iso2: 'SM', isoNumeric: '674', name: 'San Marino', continent: 'Europe', centroid: [12.46, 43.94], microstate: true },
  { iso3: 'SRB', iso2: 'RS', isoNumeric: '688', name: 'Serbia', continent: 'Europe', centroid: [20.8, 44.2] },
  { iso3: 'SVK', iso2: 'SK', isoNumeric: '703', name: 'Slovakia', continent: 'Europe', centroid: [19.5, 48.7] },
  { iso3: 'SVN', iso2: 'SI', isoNumeric: '705', name: 'Slovenia', continent: 'Europe', centroid: [14.8, 46.1] },
  { iso3: 'ESP', iso2: 'ES', isoNumeric: '724', name: 'Spain', continent: 'Europe', centroid: [-3.6, 40.2] },
  { iso3: 'SWE', iso2: 'SE', isoNumeric: '752', name: 'Sweden', continent: 'Europe', centroid: [16.7, 62.8] },
  { iso3: 'CHE', iso2: 'CH', isoNumeric: '756', name: 'Switzerland', continent: 'Europe', centroid: [8.2, 46.8] },
  { iso3: 'UKR', iso2: 'UA', isoNumeric: '804', name: 'Ukraine', continent: 'Europe', centroid: [31.4, 49.0] },
  { iso3: 'GBR', iso2: 'GB', isoNumeric: '826', name: 'United Kingdom', aliases: ['UK', 'Great Britain', 'Britain', 'England', 'Scotland', 'Wales'], continent: 'Europe', centroid: [-2.9, 54.1] },
  { iso3: 'VAT', iso2: 'VA', isoNumeric: '336', name: 'Vatican City', aliases: ['Vatican', 'Holy See'], continent: 'Europe', centroid: [12.45, 41.9], microstate: true },

  // NORTH AMERICA
  { iso3: 'ATG', iso2: 'AG', isoNumeric: '028', name: 'Antigua and Barbuda', aliases: ['Antigua and Barb.'], continent: 'North America', centroid: [-61.8, 17.1], microstate: true },
  { iso3: 'BHS', iso2: 'BS', isoNumeric: '044', name: 'Bahamas', aliases: ['The Bahamas'], continent: 'North America', centroid: [-77.4, 24.5] },
  { iso3: 'BRB', iso2: 'BB', isoNumeric: '052', name: 'Barbados', continent: 'North America', centroid: [-59.5, 13.2], microstate: true },
  { iso3: 'BLZ', iso2: 'BZ', isoNumeric: '084', name: 'Belize', continent: 'North America', centroid: [-88.7, 17.2] },
  { iso3: 'CAN', iso2: 'CA', isoNumeric: '124', name: 'Canada', continent: 'North America', centroid: [-98.3, 59.0] },
  { iso3: 'CRI', iso2: 'CR', isoNumeric: '188', name: 'Costa Rica', continent: 'North America', centroid: [-84.2, 10.0] },
  { iso3: 'CUB', iso2: 'CU', isoNumeric: '192', name: 'Cuba', continent: 'North America', centroid: [-79.0, 21.6] },
  { iso3: 'DMA', iso2: 'DM', isoNumeric: '212', name: 'Dominica', continent: 'North America', centroid: [-61.4, 15.4], microstate: true },
  { iso3: 'DOM', iso2: 'DO', isoNumeric: '214', name: 'Dominican Republic', aliases: ['Dominican Rep.'], continent: 'North America', centroid: [-70.5, 18.9] },
  { iso3: 'SLV', iso2: 'SV', isoNumeric: '222', name: 'El Salvador', continent: 'North America', centroid: [-88.9, 13.7] },
  { iso3: 'GRD', iso2: 'GD', isoNumeric: '308', name: 'Grenada', continent: 'North America', centroid: [-61.7, 12.1], microstate: true },
  { iso3: 'GTM', iso2: 'GT', isoNumeric: '320', name: 'Guatemala', continent: 'North America', centroid: [-90.4, 15.7] },
  { iso3: 'HTI', iso2: 'HT', isoNumeric: '332', name: 'Haiti', continent: 'North America', centroid: [-72.7, 18.9] },
  { iso3: 'HND', iso2: 'HN', isoNumeric: '340', name: 'Honduras', continent: 'North America', centroid: [-86.6, 14.8] },
  { iso3: 'JAM', iso2: 'JM', isoNumeric: '388', name: 'Jamaica', continent: 'North America', centroid: [-77.3, 18.1] },
  { iso3: 'MEX', iso2: 'MX', isoNumeric: '484', name: 'Mexico', continent: 'North America', centroid: [-102.5, 23.9] },
  { iso3: 'NIC', iso2: 'NI', isoNumeric: '558', name: 'Nicaragua', continent: 'North America', centroid: [-85.0, 12.8] },
  { iso3: 'PAN', iso2: 'PA', isoNumeric: '591', name: 'Panama', continent: 'North America', centroid: [-80.1, 8.5] },
  { iso3: 'KNA', iso2: 'KN', isoNumeric: '659', name: 'Saint Kitts and Nevis', aliases: ['St. Kitts and Nevis', 'St Kitts and Nevis'], continent: 'North America', centroid: [-62.7, 17.3], microstate: true },
  { iso3: 'LCA', iso2: 'LC', isoNumeric: '662', name: 'Saint Lucia', aliases: ['St. Lucia', 'St Lucia'], continent: 'North America', centroid: [-61.0, 13.9], microstate: true },
  { iso3: 'VCT', iso2: 'VC', isoNumeric: '670', name: 'Saint Vincent and the Grenadines', aliases: ['St. Vin. and Gren.', 'St. Vincent and the Grenadines'], continent: 'North America', centroid: [-61.2, 13.2], microstate: true },
  { iso3: 'TTO', iso2: 'TT', isoNumeric: '780', name: 'Trinidad and Tobago', continent: 'North America', centroid: [-61.3, 10.5] },
  { iso3: 'USA', iso2: 'US', isoNumeric: '840', name: 'United States', aliases: ['United States of America', 'US', 'U.S.', 'U.S.A.'], continent: 'North America', centroid: [-98.6, 39.8] },

  // SOUTH AMERICA
  { iso3: 'ARG', iso2: 'AR', isoNumeric: '032', name: 'Argentina', continent: 'South America', centroid: [-65.2, -35.4] },
  { iso3: 'BOL', iso2: 'BO', isoNumeric: '068', name: 'Bolivia', continent: 'South America', centroid: [-64.7, -16.7] },
  { iso3: 'BRA', iso2: 'BR', isoNumeric: '076', name: 'Brazil', continent: 'South America', centroid: [-53.1, -10.8] },
  { iso3: 'CHL', iso2: 'CL', isoNumeric: '152', name: 'Chile', continent: 'South America', centroid: [-71.4, -37.8] },
  { iso3: 'COL', iso2: 'CO', isoNumeric: '170', name: 'Colombia', continent: 'South America', centroid: [-73.1, 3.9] },
  { iso3: 'ECU', iso2: 'EC', isoNumeric: '218', name: 'Ecuador', continent: 'South America', centroid: [-78.8, -1.4] },
  { iso3: 'GUY', iso2: 'GY', isoNumeric: '328', name: 'Guyana', continent: 'South America', centroid: [-58.9, 4.8] },
  { iso3: 'PRY', iso2: 'PY', isoNumeric: '600', name: 'Paraguay', continent: 'South America', centroid: [-58.4, -23.2] },
  { iso3: 'PER', iso2: 'PE', isoNumeric: '604', name: 'Peru', continent: 'South America', centroid: [-74.4, -9.2] },
  { iso3: 'SUR', iso2: 'SR', isoNumeric: '740', name: 'Suriname', continent: 'South America', centroid: [-55.9, 4.1] },
  { iso3: 'URY', iso2: 'UY', isoNumeric: '858', name: 'Uruguay', continent: 'South America', centroid: [-56.0, -32.8] },
  { iso3: 'VEN', iso2: 'VE', isoNumeric: '862', name: 'Venezuela', continent: 'South America', centroid: [-66.2, 7.1] },

  // OCEANIA
  { iso3: 'AUS', iso2: 'AU', isoNumeric: '036', name: 'Australia', continent: 'Oceania', centroid: [134.5, -25.7] },
  { iso3: 'FJI', iso2: 'FJ', isoNumeric: '242', name: 'Fiji', continent: 'Oceania', centroid: [178.0, -17.8] },
  { iso3: 'KIR', iso2: 'KI', isoNumeric: '296', name: 'Kiribati', continent: 'Oceania', centroid: [-157.4, 1.9], microstate: true },
  { iso3: 'MHL', iso2: 'MH', isoNumeric: '584', name: 'Marshall Islands', aliases: ['Marshall Is.'], continent: 'Oceania', centroid: [171.2, 7.1], microstate: true },
  { iso3: 'FSM', iso2: 'FM', isoNumeric: '583', name: 'Micronesia', aliases: ['Federated States of Micronesia'], continent: 'Oceania', centroid: [158.2, 6.9], microstate: true },
  { iso3: 'NRU', iso2: 'NR', isoNumeric: '520', name: 'Nauru', continent: 'Oceania', centroid: [166.9, -0.5], microstate: true },
  { iso3: 'NZL', iso2: 'NZ', isoNumeric: '554', name: 'New Zealand', continent: 'Oceania', centroid: [172.5, -41.8] },
  { iso3: 'PLW', iso2: 'PW', isoNumeric: '585', name: 'Palau', continent: 'Oceania', centroid: [134.6, 7.5], microstate: true },
  { iso3: 'PNG', iso2: 'PG', isoNumeric: '598', name: 'Papua New Guinea', continent: 'Oceania', centroid: [145.2, -6.5] },
  { iso3: 'WSM', iso2: 'WS', isoNumeric: '882', name: 'Samoa', continent: 'Oceania', centroid: [-172.1, -13.8], microstate: true },
  { iso3: 'SLB', iso2: 'SB', isoNumeric: '090', name: 'Solomon Islands', aliases: ['Solomon Is.'], continent: 'Oceania', centroid: [160.2, -9.6] },
  { iso3: 'TON', iso2: 'TO', isoNumeric: '776', name: 'Tonga', continent: 'Oceania', centroid: [-175.2, -21.2], microstate: true },
  { iso3: 'TUV', iso2: 'TV', isoNumeric: '798', name: 'Tuvalu', continent: 'Oceania', centroid: [179.2, -8.5], microstate: true },
  { iso3: 'VUT', iso2: 'VU', isoNumeric: '548', name: 'Vanuatu', continent: 'Oceania', centroid: [167.0, -16.2] },

  // POPULAR TRACKED TERRITORIES (selectable on map & sidebar, excluded from sovereign world denominator)
  { iso3: 'ABW', iso2: 'AW', isoNumeric: '533', name: 'Aruba', continent: 'North America', centroid: [-70.0, 12.5], microstate: true, territory: true },
  { iso3: 'BMU', iso2: 'BM', isoNumeric: '060', name: 'Bermuda', continent: 'North America', centroid: [-64.8, 32.3], microstate: true, territory: true },
  { iso3: 'VGB', iso2: 'VG', isoNumeric: '092', name: 'British Virgin Islands', aliases: ['British Virgin Is.', 'BVI'], continent: 'North America', centroid: [-64.6, 18.4], microstate: true, territory: true },
  { iso3: 'CYM', iso2: 'KY', isoNumeric: '136', name: 'Cayman Islands', aliases: ['Cayman Is.'], continent: 'North America', centroid: [-81.2, 19.3], microstate: true, territory: true },
  { iso3: 'CUW', iso2: 'CW', isoNumeric: '531', name: 'Curaçao', aliases: ['Curacao'], continent: 'North America', centroid: [-69.0, 12.2], microstate: true, territory: true },
  { iso3: 'FRO', iso2: 'FO', isoNumeric: '234', name: 'Faroe Islands', aliases: ['Faeroe Is.'], continent: 'Europe', centroid: [-6.9, 62.0], microstate: true, territory: true },
  { iso3: 'PYF', iso2: 'PF', isoNumeric: '258', name: 'French Polynesia', aliases: ['Fr. Polynesia', 'Tahiti'], continent: 'Oceania', centroid: [-149.4, -17.7], microstate: true, territory: true },
  { iso3: 'GRL', iso2: 'GL', isoNumeric: '304', name: 'Greenland', continent: 'North America', centroid: [-41.3, 74.7], territory: true },
  { iso3: 'HKG', iso2: 'HK', isoNumeric: '344', name: 'Hong Kong', continent: 'Asia', centroid: [114.2, 22.3], microstate: true, territory: true },
  { iso3: 'MAC', iso2: 'MO', isoNumeric: '446', name: 'Macao', aliases: ['Macau'], continent: 'Asia', centroid: [113.5, 22.2], microstate: true, territory: true },
  { iso3: 'NCL', iso2: 'NC', isoNumeric: '540', name: 'New Caledonia', continent: 'Oceania', centroid: [165.6, -21.3], territory: true },
  { iso3: 'PRI', iso2: 'PR', isoNumeric: '630', name: 'Puerto Rico', continent: 'North America', centroid: [-66.5, 18.2], territory: true },
  { iso3: 'TCA', iso2: 'TC', isoNumeric: '796', name: 'Turks and Caicos Islands', aliases: ['Turks and Caicos Is.', 'Turks and Caicos'], continent: 'North America', centroid: [-71.8, 21.8], microstate: true, territory: true },
  { iso3: 'VIR', iso2: 'VI', isoNumeric: '850', name: 'U.S. Virgin Islands', aliases: ['U.S. Virgin Is.', 'US Virgin Islands', 'USVI'], continent: 'North America', centroid: [-64.9, 18.3], microstate: true, territory: true },
];

export const COUNTRIES: CountryMeta[] = [...RAW_COUNTRIES].sort((a, b) =>
  a.name.localeCompare(b.name)
);

export const COUNTRY_BY_ISO3 = new Map<string, CountryMeta>(
  COUNTRIES.map((c) => [c.iso3, c])
);

export const COUNTRY_BY_NUMERIC = new Map<string, CountryMeta>(
  COUNTRIES.filter((c) => c.isoNumeric).map((c) => [c.isoNumeric!, c])
);

export const COUNTRY_BY_ATLAS_NAME = new Map<string, CountryMeta>(
  COUNTRIES.filter((c) => c.atlasName).map((c) => [c.atlasName!.toLowerCase(), c])
);

const LOOKUP_INDEX = new Map<string, CountryMeta>();
for (const country of COUNTRIES) {
  LOOKUP_INDEX.set(country.iso3.toLowerCase(), country);
  LOOKUP_INDEX.set(country.iso2.toLowerCase(), country);
  LOOKUP_INDEX.set(country.name.toLowerCase(), country);
  if (country.isoNumeric) {
    LOOKUP_INDEX.set(country.isoNumeric, country);
    LOOKUP_INDEX.set(String(Number(country.isoNumeric)), country);
  }
  if (country.atlasName) {
    LOOKUP_INDEX.set(country.atlasName.toLowerCase(), country);
  }
  if (country.aliases) {
    for (const alias of country.aliases) {
      LOOKUP_INDEX.set(alias.toLowerCase(), country);
    }
  }
}

export function resolveCountry(identifier: string): CountryMeta | undefined {
  const normalized = identifier.trim().toLowerCase();
  if (!normalized) return undefined;
  return LOOKUP_INDEX.get(normalized);
}

export function resolveAtlasFeature(
  id: string | number | undefined,
  name: string | undefined
): CountryMeta | undefined {
  if (id !== undefined && id !== null) {
    const padded = String(id).padStart(3, '0');
    const byNum = COUNTRY_BY_NUMERIC.get(padded);
    if (byNum) return byNum;
  }
  if (name) {
    const byAtlas = COUNTRY_BY_ATLAS_NAME.get(name.toLowerCase());
    if (byAtlas) return byAtlas;
    const byLookup = LOOKUP_INDEX.get(name.toLowerCase());
    if (byLookup) return byLookup;
  }
  return undefined;
}
