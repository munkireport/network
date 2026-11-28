var networkIndicator = function(colNumber, row){
    var col = $('td:eq('+colNumber+')', row),
        status = col.text();
    
    // Check for disconnected state
    if (status === '0' || status === null) {
        col.html('<span class="label label-danger">' + i18n.t('disconnected') + '</span>');
        return;
    }
    
    // For status 1, check activemedia
    if (status === '1') {
        var activemedia = $('td:eq(11)', row).text(); // Assuming activemedia is in column 11
        if (!activemedia || activemedia === 'none') {
            col.html('<span class="label label-info">' + i18n.t('active') + '</span>');
        } else {
            col.html('<span class="label label-success">' + i18n.t('connected') + '</span>');
        }
    }
}

// Make sure the formatter is available globally
window.networkIndicator = networkIndicator; 